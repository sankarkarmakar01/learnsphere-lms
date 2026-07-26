exports.dashboardController = (req, res) => {
  res.json({
    message: "Welcome to the protected dashboard",
    userId: req.user,
    role: req.role,
  });
};
