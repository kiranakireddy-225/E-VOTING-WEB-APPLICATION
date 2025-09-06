const express = require("express");
const router = express.Router();
const Election = require("../models/Election");

// Get all elections
router.get("/", async (req, res) => {
  try {
    const elections = await Election.find().populate("candidates");
    res.json(elections);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch elections" });
  }
});

// Create a new election
router.post("/", async (req, res) => {
  try {
    const { title, startDate, endDate } = req.body;
    const election = new Election({ title, startDate, endDate });
    await election.save();
    res.status(201).json(election);
  } catch (error) {
    res.status(400).json({ error: "Failed to create election" });
  }
});

module.exports = router;
