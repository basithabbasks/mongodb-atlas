const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// MongoDB connection
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB!");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1); // Stop server if DB not connected
  }
}

// Call DB connection
connectDB();

app.get('/', (req, res) => {
  res.send('Hello Kalvians 🚀 MongoDB is connected!');
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
