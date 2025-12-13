const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config(); // Pulls in .env vars

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware (process requests)
app.use(cors({ origin: "http://localhost:3000" })); // Allow frontend (we'll set up later)
app.use(express.json()); // Parse incoming JSON

// DB Connection Function (UPDATED: No deprecated options)
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected! 🌍 Ready for eco-data.");
  } catch (error) {
    console.error("❌ MongoDB Error:", error.message);
    process.exit(1); // Bail if DB fails
  }
};

// Fire up DB connection
connectDB();

// Routes (start simple)
app.get("/", (req, res) => {
  res.json({
    message: "Eco-Tracker Backend Alive! 🌿",
    version: "1.0.0",
    dbStatus:
      mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
  });
});

// 404 Handler (catch-all - FIXED: no path for universal match)
app.use((req, res) => {
  res.status(404).json({ error: "Eco-path not found... Try / 🌍" });
});

// Global Error Handler (bonus)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went green-wrong! 😅" });
});

// Listen on Port
app.listen(PORT, () => {
  console.log(`🌿 Eco-Server running on http://localhost:${PORT}`);
});
