const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const authMiddleware = require("./middleware/authMiddleware");
const problemRoutes = require("./routes/problemRoutes");
const statsRoutes = require("./routes/statsRoutes");
const badgeRoutes = require("./routes/badgeRoutes");

// Load environment variables
const path = require("path");

dotenv.config({
  path: path.join(__dirname, ".env"),
});

console.log("SERVER EMAIL_USER:", process.env.EMAIL_USER);
console.log("SERVER EMAIL_PASS:", !!process.env.EMAIL_PASS);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/problems", problemRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/badges", badgeRoutes);

app.get("/api/profile", authMiddleware, (req, res) => {
  res.status(200).json({
    message: "Protected Route Accessed Successfully",
    user: req.user,
  });
});

// Connect to MongoDB and start the server only after successful connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("Ready State:", mongoose.connection.readyState);
console.log("Database:", mongoose.connection.name);
console.log("Host:", mongoose.connection.host);

    console.log("✅ MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ MongoDB Connection Error:", err.message);
    process.exit(1);
  }
};

startServer();