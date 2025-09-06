const express = require("express");
const router = express.Router();
const Vote = require("../models/Vote");
const Candidate = require("../models/Candidate");

// Get results of specific election
router.get("/:electionId", async (req, res) => {
  try {
    const candidates = await Candidate.find({ election: req.params.electionId });
    const results = [];
    for (const candidate of candidates) {
      const count = await Vote.countDocuments({ candidate: candidate._id });
      results.push({ name: candidate.name, votes: count });
    }
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch results" });
  }
});

module.exports = router;
