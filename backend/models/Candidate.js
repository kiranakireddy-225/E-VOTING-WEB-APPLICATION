const mongoose = require("mongoose");

const CandidateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  details: String,
  photo: String,
  election: { type: mongoose.Schema.Types.ObjectId, ref: "Election", required: true },
});

module.exports = mongoose.model("Candidate", CandidateSchema);
