// CampusBuzz seed script · supplied outline (Week 6). Run with: npm run seed
// It EMPTIES each collection and loads the sample data again.
// Use it only on your laptop and the class Atlas database. Never on real data.
require("dotenv").config();
const { connectDB, disconnectDB } = require("../db");

const users = require("../data/users.json");
const posts = require("../data/posts.json");
const comments = require("../data/comments.json");

async function seed() {
  await connectDB();
  const counts = [];

  // ---- GAP 1 · F3 · users ----
  // const User = require("../models/User");
  // await User.deleteMany({});
  // await User.insertMany(users);
  //   Week 11: replace the line above with
  //   const { withDemoPasswords } = require("../utils/demoPasswords");
  //   await User.insertMany(await withDemoPasswords(users));
  // counts.push("Users " + (await User.countDocuments()));

  // ---- GAP 2 · F2 · posts ----
  // const Post = require("../models/Post");
  // await Post.deleteMany({});
  // await Post.insertMany(posts);
  // counts.push("Posts " + (await Post.countDocuments()));

  // ---- GAP 3 · F1 · comments ----
  // const Comment = require("../models/Comment");
  // await Comment.deleteMany({});
  // await Comment.insertMany(comments);
  // counts.push("Comments " + (await Comment.countDocuments()));

  console.log(counts.join(" · ")); // Users 5 · Posts 24 · Comments 12
  await disconnectDB();
}

seed().catch((error) => {
  console.error("Seed failed: " + error.message);
  process.exit(1);
});
