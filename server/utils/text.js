// CampusBuzz · supplied server helpers (Weeks 4–7). You don't need to change this file.

// Number of words in a text: groups of characters between spaces, tabs or new lines.
function countWords(text) {
  const trimmed = String(text || "").trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

// "Code Sprint 2026: a 24-hour hackathon!" -> "code-sprint-2026-a-24-hour-hackathon"
function makeSlug(title) {
  return String(title)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// The first 25 words, followed by "…" when the post is longer.
function makeExcerpt(body) {
  const words = String(body || "").trim().split(/\s+/).filter(Boolean);
  return words.slice(0, 25).join(" ") + (words.length > 25 ? "…" : "");
}

// Adds words, readingTime and excerpt to a post; adds a slug only if it has none,
// so a post's web address never changes after it is created.
function addExtras(post) {
  post.words = countWords(post.body);
  post.readingTime = Math.max(1, Math.ceil(post.words / 200));
  post.excerpt = makeExcerpt(post.body);
  if (!post.slug) {
    post.slug = makeSlug(post.title);
  }
  return post;
}

// Weeks 4–5 (arrays): the next free id, e.g. "p25".
function nextPostIdFromArray(posts) {
  let max = 0;
  for (const post of posts) {
    max = Math.max(max, Number(post._id.slice(1)));
  }
  return "p" + String(max + 1).padStart(2, "0");
}

// Week 7 (MongoDB): the same, using the Post model.
async function nextPostId(Post) {
  const posts = await Post.find({}, { _id: 1 });
  return nextPostIdFromArray(posts);
}

module.exports = { countWords, makeSlug, makeExcerpt, addExtras, nextPostIdFromArray, nextPostId };
