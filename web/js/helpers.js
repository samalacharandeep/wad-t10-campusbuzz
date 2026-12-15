// CampusBuzz · supplied helper for Week 2 (you don't need to change this file).
// countWords("Join the Robotics Club") returns 4.
// A word is any group of characters between spaces, tabs or new lines.
function countWords(text) {
  var trimmed = text.trim();
  if (trimmed === "") {
    return 0;
  }
  return trimmed.split(/\s+/).length;
}
