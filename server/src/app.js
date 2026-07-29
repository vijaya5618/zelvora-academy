const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const moduleRoutes = require("./routes/moduleRoutes");
const studentProgressRoutes = require("./routes/studentProgressRoutes");
const passwordResetRequestRoutes = require("./routes/passwordResetRequestRoutes");

const app = express();

// ========================================
// Middleware
// ========================================

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://zelvora-academy.vercel.app",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// ========================================
// API Routes
// ========================================

app.use("/api", authRoutes);
app.use("/api", adminRoutes);
app.use("/api", registrationRoutes);
app.use("/api", studentRoutes);
app.use("/api", courseRoutes);
app.use("/api", moduleRoutes);
app.use("/api/student-progress", studentProgressRoutes);
app.use("/api/password-reset", passwordResetRequestRoutes);

// ========================================
// Root Route
// ========================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    application: "Zelvora Academy Backend",
    version: "1.0.0",
    message: "Backend is running successfully 🚀",
  });
});

// ========================================
// 404 Route
// ========================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

module.exports = app;