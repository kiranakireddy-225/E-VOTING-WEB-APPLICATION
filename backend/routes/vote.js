const express = require("express");
const router = express.Router();
const Vote = require("../models/Vote");

// Cast vote with enforcement of one vote per voter per election
router.post("/", async (req, res) => {
  try {
    const { voter, election, candidate } = req.body;
    const existingVote = await Vote.findOne({ voter, election });
    if (existingVote) {
      return res.status(400).json({ error: "You have already voted in this election" });
    }
    const vote = new Vote({ voter, election, candidate });
    await vote.save();
    res.status(201).json(vote);
  } catch (error) {
    res.status(400).json({ error: "Failed to cast vote" });
  }
});

module.exports = router;
