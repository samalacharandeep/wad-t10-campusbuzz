// F2 · Write · Week 6 · the Post model
// The full schema is in weekly-tasks/week-06-mongodb/README.md (handbook page 23).
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  _id: { type: String } // "p10"
  // TODO: title (5 to 80), slug (required, unique), category (enum of four), tags [String], body (required)
  // TODO: words, readingTime, excerpt, authorId (required)
  // TODO: status (enum ["DRAFT", "IN_REVIEW", "PUBLISHED"], default "DRAFT"), reviewNote, publishedAt
}, { timestamps: true });

// TODO: postSchema.index({ status: 1, category: 1 });
// TODO: postSchema.index({ tags: 1 });

module.exports = mongoose.model("Post", postSchema);
