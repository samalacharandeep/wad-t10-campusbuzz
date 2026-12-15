// F2 · Write · web/js/write.js
// Week 2: plain JavaScript (var, function, for, if).
// Week 3: edit mode (write.html?id=p05), spread, arrow functions, destructuring.
// Steps: weekly-tasks/week-02-javascript/README.md
// countWords(text) comes from the supplied helpers.js.

// Week 2 · step 1: at least 1 minute; 230 words -> 2, 450 words -> 3.
function readingTime(words) {
    // TODO: return Math.max(1, Math.ceil(words / 200));
}

// "Hackathon, Coding-Club" -> ["hackathon", "coding-club"]  (the code is in the README)
function readTags(text) {
    // TODO
}

// Week 2 · step 2: Save draft needs only a title. Keep { title, category, tags, body }
// in localStorage under the key "draft", and load it back when the page opens.
function saveDraft() {
    // TODO
}

function loadDraft() {
    // TODO
}

// Week 2 · step 3: Submit checks a 5–80 character title, a category, up to 3 tags and
// at least 100 words. Show a red message under the wrong field, or the "Sent for review"
// modal, then clear the draft.
function submitPost() {
    // TODO
}

// Run when the page opens.
// TODO: show "N words · M min read" on every key press in the body box (addEventListener "input")
// TODO: loadDraft();
