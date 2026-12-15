// F1 · Read · web/js/buzz.js
// Week 2: plain JavaScript (var, function, for, if).
// Week 3: rewrite with fetch, async/await, arrow functions, destructuring, template literals.
// Steps: weekly-tasks/week-02-javascript/README.md

// Week 2 · step 1: draw cards for a list of posts into #postGrid.
// Only posts with status "PUBLISHED" appear on the Buzz page (18 of the 24).
function showPosts(list) {
    // TODO: loop over list and add one card per post (see the README for the card HTML)
}

// Week 2 · step 2: read the search text (titles) and the category, keep only matching
// published posts, then call showPosts(...) and update the "N posts found" line.
function applyFilters() {
    // TODO
}

// Week 2 · step 3: clicking a card opens a Bootstrap modal with the title, writer and reading time.
function openPost(postId) {
    // TODO
}

// Run when the page opens.
// TODO: applyFilters();
// TODO: document.getElementById("searchBox").addEventListener("input", applyFilters);
// TODO: document.getElementById("categorySelect").addEventListener("change", applyFilters);
