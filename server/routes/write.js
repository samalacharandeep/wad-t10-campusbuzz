// F2 · Write · create, edit and submit drafts
// Week 4: arrays in memory. Week 7: MongoDB (Post model).
const express = require("express");
const posts = require("../data/posts");
const { addExtras, nextPostIdFromArray } = require("../utils/text");
const notBuilt = require("./notBuilt");

const router = express.Router();

// F2, Week 4 · step 1: POST /api/posts saves a new DRAFT.
//   Body: { authorId, title, category, tags, body }  (Week 5: author from req.user, never the body)
//   const post = { _id: nextPostIdFromArray(posts), authorId, title, category, tags, body,
//                  status: "DRAFT", reviewNote: null, publishedAt: null, createdAt: new Date().toISOString() };
//   addExtras(post);  // adds words, readingTime, excerpt and slug for you
//   posts.push(post); reply 201 with the post.
router.post("/", notBuilt("F2", "POST /api/posts"));

// F2, Week 4 · step 2: PUT /api/posts/:id saves changes to a draft (404 if missing).
//   Change title, category, tags, body, then addExtras(post) again. The slug never changes.
router.put("/:id", notBuilt("F2", "PUT /api/posts/:id"));

// F2, Week 4 · step 3: PUT /api/posts/:id/submit
//   fewer than 100 words -> 400 { message: "Write at least 100 words" }
//   else status "IN_REVIEW", reviewNote = null (the editor's old note is cleared). Reply 200.
router.put("/:id/submit", notBuilt("F2", "PUT /api/posts/:id/submit"));

module.exports = router;
