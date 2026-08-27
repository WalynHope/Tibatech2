const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment');
const { protect } = require('../middleware/authMiddleware');

// Create appointment - patient books
router.post("/", protect, async (req, res) => {
  try {
    const { doctor, date, time, reason } = req.body;

    const newAppointment = await Appointment.create({
      patient: req.user.id,
      doctor,
      date,
      time,
      reason
    });

    res.status(201).json(newAppointment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get my appointments (patient sees his, doctor sees his)
router.get("/my", protect, async (req, res) => {
  try {
    let appointments;
    if (req.user.role === "doctor") {
      appointments = await Appointment.find({ doctor: req.user.id }).populate("patient", "name email").populate("doctor", "name email");
    } else {
      appointments = await Appointment.find({ patient: req.user.id }).populate("doctor", "name email").populate("patient", "name email");
    }
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;