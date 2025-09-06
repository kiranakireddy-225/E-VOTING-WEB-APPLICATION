const express = require("express");
const router = express.Router();
const Candidate = require("../models/Candidate");

// Add candidate
router.post("/", async (req, res) => {
  try {
    const { name, details, photo, election } = req.body;
    const candidate = new Candidate({ name, details, photo, election });
    await candidate.save();
    res.status(201).json(candidate);
  } catch (error) {
    res.status(400).json({ error: "Failed to add candidate" });
  }
});

// Get candidates for specific election
router.get("/:electionId", async (req, res) => {
  try {
    const candidates = await Candidate.find({ election: req.params.electionId });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch candidates" });
  }
});

module.exports = router;
