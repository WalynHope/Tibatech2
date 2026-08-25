const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]; // Bearer token123

  if (!token) return res.status(401).json({ message: "No token, not authorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = protect;

// --- MIDDLEWARE MUST BE FIRST ---
app.use(cors());
app.use(express.json()); // <--- This line fixes your error

// --- ROUTES MUST BE AFTER ---
app.use("/api/auth", require("./routes/auth"));
app.use("/api/doctors", require("./routes/doctor"));
app.use("/api/appointments", require("./routes/appointment"));

app.get("/", (req, res) => {
  res.send("TibaHealth API is running");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ MongoDB Error:", err.message));

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});