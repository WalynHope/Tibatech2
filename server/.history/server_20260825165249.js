const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use("/api/auth", require("./routes/auth"));
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log(" MongoDB Connected"))
  .catch(err => console.log(" MongoDB Error:", err.message));

app.get("/", (req, res) => {
  res.send("TibaHealth API is running");
});

app.listen(5000, () => {
  console.log(" Server running on http://localhost:5000");
});