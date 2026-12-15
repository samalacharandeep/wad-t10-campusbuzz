// F1 · Read · /api/posts (published posts and comments)
// Week 4: arrays in memory. Week 7: MongoDB (Post and Comment models).
const express = require("express");
const posts = require("../data/posts");
const comments = require("../data/comments");
const notBuilt = require("./notBuilt");

const router = express.Router();

// ---- Worked example (supplied) ----
// GET /api/posts -> published posts only, newest first.  ?category=TECH -> 5
router.get("/", (req, res) => {
  let result = posts.filter((post) => post.status === "PUBLISHED");

  if (req.query.category) {
    result = result.filter((post) => post.category === req.query.category);
  }

  // F1, Week 4 · step 1: add ?tag=beginners here (4 posts), the same way.

  result = [...result].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
  res.json(result);
});

// F1, Week 4 · step 2: one published post by its slug, else 404 { message: "Post not found" }.
router.get("/:slug", notBuilt("F1", "GET /api/posts/:slug"));

// F1, Week 4 · step 3: comments, for PUBLISHED posts only (else 404).
//   GET  -> that post's comments, oldest first.
//   POST -> body { userId, text } (Week 5: user from req.user). New id "c13", createdAt now. Reply 201.
router.get("/:id/comments", notBuilt("F1", "GET /api/posts/:id/comments"));
router.post("/:id/comments", notBuilt("F1", "POST /api/posts/:id/comments"));

// F1, Week 5: DELETE /api/posts/:id for the editor only (demoAuth, requireEditor).
//   Week 7: also delete its comments with Comment.deleteMany({ postId }).

module.exports = router;
