const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const http = require("http");
const path = require("path");

const connectDB = require("./config/db");
const configureSocket = require("./socketServer/socketServer"); 

// Grouped Route Imports
const authRoutes = require("./routes/auth.routes");
const blogRoutes = require("./routes/blog.routes");
const courseRoutes = require("./routes/course.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const healthRoutes = require("./routes/health.routes");
const purchaseRoutes = require("./routes/purchase.routes");
const quizRoutes = require("./routes/quiz.routes");
const userRoutes = require("./routes/user.routes");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8000;

//* Middlewares
const clientOrigins = process.env.CLIENT_URL
  ? process.env.CLIENT_URL.split(",").map((url) => url.trim())
  : ["http://localhost:5173"];

app.use(
  cors({
    origin: clientOrigins,
    credentials: true,
  })
);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//* Connect MongoDB
connectDB();

//* Mount Routes
app.use("/api", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", dashboardRoutes);
app.use("/api/users", userRoutes);
app.use("/api", courseRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api", purchaseRoutes);

//* Create HTTP server and configure Socket.io
const server = http.createServer(app);
configureSocket(server);

//^ Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: "Internal server error" });
});

//* Start server
server.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
