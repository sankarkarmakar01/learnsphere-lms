const ipStore = new Map();
const userStore = new Map();
const authFailStore = new Map();

// Configuration helper
const getEnvNum = (key, fallback) => {
  const val = process.env[key];
  return val ? parseInt(val, 10) : fallback;
};

// Generic window rate limiter generator
const createWindowLimiter = ({ windowMs, maxRequests, keyPrefix, store }) => {
  return (req, res, next) => {
    let key = req.ip || req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown-ip";
    if (keyPrefix === "user" && req.user && req.user.id) {
      key = req.user.id;
    }
    key = `${keyPrefix}:${key}`;

    const now = Date.now();
    let record = store.get(key);

    if (!record) {
      record = { count: 1, resetTime: now + windowMs };
      store.set(key, record);
    } else {
      if (now > record.resetTime) {
        record.count = 1;
        record.resetTime = now + windowMs;
      } else {
        record.count += 1;
      }
    }

    const remaining = Math.max(0, maxRequests - record.count);
    res.setHeader("X-RateLimit-Limit", maxRequests);
    res.setHeader("X-RateLimit-Remaining", remaining);
    res.setHeader("X-RateLimit-Reset", Math.ceil(record.resetTime / 1000));

    if (record.count > maxRequests) {
      const retryAfter = Math.ceil((record.resetTime - now) / 1000);
      res.setHeader("Retry-After", retryAfter);
      return res.status(429).json({
        message: "Too many requests. Please try again later.",
        retryAfter,
      });
    }

    next();
  };
};

// Public endpoints rate limiter
const publicRateLimiter = (req, res, next) => {
  const windowMs = getEnvNum("RATE_LIMIT_PUBLIC_WINDOW_MS", 15 * 60 * 1000);
  const maxRequests = getEnvNum("RATE_LIMIT_PUBLIC_MAX", 100);
  createWindowLimiter({
    windowMs,
    maxRequests,
    keyPrefix: "public",
    store: ipStore,
  })(req, res, next);
};

// Authenticated user action rate limiter
const userRateLimiter = (req, res, next) => {
  const windowMs = getEnvNum("RATE_LIMIT_USER_WINDOW_MS", 15 * 60 * 1000);
  const maxRequests = getEnvNum("RATE_LIMIT_USER_MAX", 300);
  createWindowLimiter({
    windowMs,
    maxRequests,
    keyPrefix: "user",
    store: userStore,
  })(req, res, next);
};

// Authentication routes rate limiter with failed attempts exponential backoff
const authRateLimiter = (req, res, next) => {
  const windowMs = getEnvNum("RATE_LIMIT_AUTH_WINDOW_MS", 15 * 60 * 1000);
  const maxRequests = getEnvNum("RATE_LIMIT_AUTH_MAX", 15);
  const baseDelay = getEnvNum("AUTH_BACKOFF_BASE_MS", 1000);
  const multiplier = getEnvNum("AUTH_BACKOFF_MULTIPLIER", 2);
  const maxDelay = getEnvNum("AUTH_BACKOFF_MAX_MS", 300000);

  const clientIp = req.ip || req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown-ip";
  const email = req.body.email || req.body.username || "";

  const now = Date.now();
  const ipKey = `auth-fail:ip:${clientIp}`;
  const accountKey = email ? `auth-fail:account:${email}` : null;

  // 1. Check hard request limit per IP for the authentication window
  const authIpKey = `auth-ip:${clientIp}`;
  let ipRecord = ipStore.get(authIpKey);
  if (!ipRecord) {
    ipRecord = { count: 1, resetTime: now + windowMs };
    ipStore.set(authIpKey, ipRecord);
  } else {
    if (now > ipRecord.resetTime) {
      ipRecord.count = 1;
      ipRecord.resetTime = now + windowMs;
    } else {
      ipRecord.count += 1;
    }
  }

  if (ipRecord.count > maxRequests) {
    const retryAfter = Math.ceil((ipRecord.resetTime - now) / 1000);
    res.setHeader("Retry-After", retryAfter);
    return res.status(429).json({
      message: "Too many authentication attempts from this IP. Please try again later.",
      retryAfter,
    });
  }

  // 2. Check failed-attempt lockouts for IP and Account
  const ipFailRecord = authFailStore.get(ipKey);
  const accountFailRecord = accountKey ? authFailStore.get(accountKey) : null;

  const currentLock = Math.max(
    ipFailRecord ? ipFailRecord.lockUntil : 0,
    accountFailRecord ? accountFailRecord.lockUntil : 0
  );

  if (currentLock > now) {
    const retryAfter = Math.ceil((currentLock - now) / 1000);
    res.setHeader("Retry-After", retryAfter);
    return res.status(429).json({
      message: `Access locked due to consecutive login failures. Please try again in ${retryAfter} seconds.`,
      retryAfter,
    });
  }

  // Helper callbacks to attach to request
  req.registerLoginFailure = async (accountEmail) => {
    const targetEmail = accountEmail || email;
    const accKey = targetEmail ? `auth-fail:account:${targetEmail}` : null;

    // Increment IP failures
    const ipFail = authFailStore.get(ipKey) || { failedAttempts: 0, lockUntil: 0 };
    ipFail.failedAttempts += 1;
    const ipDelay = baseDelay * Math.pow(multiplier, ipFail.failedAttempts - 1);
    ipFail.lockUntil = Date.now() + Math.min(ipDelay, maxDelay);
    authFailStore.set(ipKey, ipFail);

    // Increment Account failures
    if (accKey) {
      const accFail = authFailStore.get(accKey) || { failedAttempts: 0, lockUntil: 0 };
      accFail.failedAttempts += 1;
      const accDelay = baseDelay * Math.pow(multiplier, accFail.failedAttempts - 1);
      accFail.lockUntil = Date.now() + Math.min(accDelay, maxDelay);
      authFailStore.set(accKey, accFail);
    }
  };

  req.registerLoginSuccess = async (accountEmail) => {
    const targetEmail = accountEmail || email;
    const accKey = targetEmail ? `auth-fail:account:${targetEmail}` : null;

    // Reset IP failures
    authFailStore.delete(ipKey);

    // Reset Account failures
    if (accKey) {
      authFailStore.delete(accKey);
    }
  };

  next();
};

module.exports = {
  publicRateLimiter,
  userRateLimiter,
  authRateLimiter,
};
