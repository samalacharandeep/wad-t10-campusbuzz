// F3 · Review · my posts, the review queue, publish or send back
// Mounted at /api, so the addresses are /api/my-posts, /api/review-queue, /api/posts/:id/status
// Week 4: arrays in memory. Week 7: MongoDB (Post model).
const express = require("express");
const posts = require("../data/posts");
const notBuilt = require("./notBuilt");

const router = express.Router();

// F3, Week 4 · step 1: GET /api/my-posts?userId=u1 -> Rahul's 5 posts, every status, newest first (createdAt).
//   Week 5: the user comes from req.user instead of ?userId.
router.get("/my-posts", notBuilt("F3", "GET /api/my-posts"));

// F3, Week 4 · step 2: GET /api/review-queue -> posts IN_REVIEW, oldest first (createdAt). 3 at the start.
router.get("/review-queue", notBuilt("F3", "GET /api/review-queue"));

// F3, Week 4 · step 3: PUT /api/posts/:id/status
//   Body { "status": "PUBLISHED" }                       -> publish: status, publishedAt = now
//   Body { "status": "DRAFT", "note": "Add the venue." } -> send back: status DRAFT, reviewNote = note
//   Not IN_REVIEW -> 409 { message: "Only posts in review can be published or sent back" }
//   Missing post -> 404. Week 5: a note of 5+ characters is required to send back (else 400).
router.put("/posts/:id/status", notBuilt("F3", "PUT /api/posts/:id/status"));

module.exports = router;
