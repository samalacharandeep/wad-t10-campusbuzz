// F3 · Review · web/js/my-posts.js
// Week 2: plain JavaScript (var, function, for, if).
// Week 3: fetch posts.json, sort newest first, destructuring, template literals.
// Steps: weekly-tasks/week-02-javascript/README.md

var CURRENT_USER = "u1"; // Rahul

// Week 2 · step 1: draw Rahul's posts into #postList, with a coloured status badge.
// Step 2: each filter button calls showMyPosts("DRAFT"), showMyPosts("IN_REVIEW") …
// Step 3: a post with a reviewNote gets "View note", a Bootstrap collapse with the editor's note.
function showMyPosts(status) {
    // TODO: loop over POSTS, keep authorId === CURRENT_USER and (status === "ALL" or post.status === status)
}

// Run when the page opens.
// TODO: showMyPosts("ALL");
