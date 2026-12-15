// F1 · Read · Week 5 · validateComment
// A comment is 1 to 300 characters after trimming, else 400.
// (The "published posts only" rule, 404, stays in the route.)

function validateComment(req, res, next) {
  // TODO: const text = String(req.body.text || "").trim();
  // TODO: text.length < 1 || text.length > 300 -> res.status(400).json({ message: "A comment is 1 to 300 characters" })
  next();
}

module.exports = validateComment;
