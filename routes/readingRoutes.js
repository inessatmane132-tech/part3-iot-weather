const express = require("express");
const router = express.Router();
const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

// POST /api/readings/fetch-now
router.post("/readings/fetch-now", async (req, res) => {
  try {
    const data = await fetchWeather();
    const reading = new Reading(data);
    await reading.save();
    res.status(201).json(reading);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/readings/current
router.get("/readings/current", async (req, res) => {
  try {
    const latest = await Reading.findOne().sort({ timestamp: -1 });
    res.json(latest || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/readings/last24
router.get("/readings/last24", async (req, res) => {
  try {
    const last24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const readings = await Reading.find({ timestamp: { $gte: last24h } }).sort({
      timestamp: -1,
    });
    res.json(readings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/readings
router.get("/readings", async (req, res) => {
  try {
    const readings = await Reading.find().sort({ timestamp: -1 });
    res.json(readings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /api/readings/:id
router.delete("/readings/:id", async (req, res) => {
  try {
    const deleted = await Reading.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Reading not found" });
    res.json({ message: "Reading deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
