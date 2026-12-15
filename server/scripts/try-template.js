// CampusBuzz · supplied try-template (Week 6). Copy it to try-posts.js, try-comments.js or try-users.js.
// It shows the four basic database steps: create, find, update, delete.
// Run your copy with: node scripts/try-posts.js
require("dotenv").config();
const { connectDB, disconnectDB } = require("../db");
const Comment = require("../models/Comment"); // change to your model

async function main() {
  await connectDB();

  // 1. Create
  const created = await Comment.create({ _id: "c99", postId: "p08", userId: "u1", text: "Test comment" });
  console.log("1. Created:", created.text);

  // 2. Find
  const found = await Comment.findById("c99");
  console.log("2. Found:", found.text, "on", found.postId);

  // 3. Update (runValidators makes Mongoose check your schema rules on updates too)
  const updated = await Comment.findByIdAndUpdate("c99", { text: "Edited comment" }, { new: true, runValidators: true });
  console.log("3. Updated:", updated.text);

  // 4. Delete
  await Comment.findByIdAndDelete("c99");
  console.log("4. Deleted. Still there?", (await Comment.findById("c99")) !== null);

  await disconnectDB();
}

main().catch(async (error) => {
  console.error("Failed:", error.message);
  await disconnectDB();
});
