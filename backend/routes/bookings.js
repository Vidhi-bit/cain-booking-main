const express = require("express");
const router = express.Router();
const Booking = require('../models/Booking');
// ✅ Test route
router.get("/test", (req, res) => {
  res.send("Booking route is working");
});
// POST /api/book
router.post("/", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ message: "Booking saved successfully" });
  } catch (error) {
    console.error("Booking error:", error);
    res.status(500).json({ error: "Failed to save booking" });
  }
});

module.exports = router;
