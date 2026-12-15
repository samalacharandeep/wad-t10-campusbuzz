// F3 · Review · Week 6 · the User model
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  _id: { type: String } // "u1"
  // TODO: name (required)
  // TODO: email (required, unique: true, lowercase: true)
  // TODO: role (enum ["WRITER", "EDITOR"], default "WRITER")
  // TODO: about (String)
  // Week 11 (F2): passwordHash (String)
});

module.exports = mongoose.model("User", userSchema);
