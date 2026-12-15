// F1 · Read · Week 6 · the Comment model
const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  _id: { type: String } // "c01"
  // TODO: postId (required), userId (required)
  // TODO: text (required, minlength 1, maxlength 300, trim: true)
  // TODO: createdAt (Date, default Date.now)
});

// TODO: commentSchema.index({ postId: 1 });

module.exports = mongoose.model("Comment", commentSchema);
