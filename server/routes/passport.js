const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET /api/passport/:passportId — public endpoint for QR scan verification
router.get("/:passportId", async (req, res) => {
  try {
    const user = await User.findOne({ passportId: req.params.passportId, role: "patient" })
      .select("name passportId role createdAt");
    if (!user) {
      return res.status(404).json({ message: "Passport not found" });
    }
    res.json({
      name: user.name,
      passportId: user.passportId,
      role: user.role,
      memberSince: user.createdAt
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
