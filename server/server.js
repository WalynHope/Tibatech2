const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// --- MIDDLEWARE MUST BE FIRST ---
app.use(cors());
app.use(express.json());

// --- ROUTES MUST BE AFTER ---
app.use("/api/auth", require("./routes/auth"));
app.use("/api/doctors", require("./routes/doctor"));
app.use("/api/appointments", require("./routes/appointment"));
app.use("/api/admin", require("./routes/admin"));
app.use("/api/passport", require("./routes/passport"));

app.get("/", (req, res) => {
  res.send("TibaHealth API is running");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err.message));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});