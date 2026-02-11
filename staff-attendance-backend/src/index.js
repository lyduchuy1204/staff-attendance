const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const staffRoutes = require("./routes/staffRoutes");

// Load biến môi trường từ .env
dotenv.config();

// Kết nối MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 4000;

// CORS - cho phép frontend domain truy cập
const corsOptions = {
  origin: process.env.CORS_ORIGIN
    ? process.env.CORS_ORIGIN.split(",")
    : "http://localhost:5173",
  credentials: true,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use("/api/staffs", staffRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Staff Attendance API is running 🚀" });
});

// Start server
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
