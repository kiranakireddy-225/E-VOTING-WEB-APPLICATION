const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["voter", "admin"], default: "voter" },
});

module.exports = mongoose.model("User", UserSchema);
