// F2 · Write · Week 5 · validatePost (used on Save: POST and PUT)
// A draft may be short: the 100-word rule lives in the submit route, not here.
// The full shape is on handbook page 21.
const CATEGORIES = ["TECH", "CLUBS", "PLACEMENTS", "CAMPUS"];

function validatePost(req, res, next) {
  // TODO: title 5 to 80 characters after trim -> else 400 "Title needs 5 to 80 characters"
  // TODO: category one of CATEGORIES           -> else 400 "Choose one of the four categories"
  // TODO: tags an array of up to 3             -> else 400 "Use up to 3 tags"
  next();
}

module.exports = validatePost;
