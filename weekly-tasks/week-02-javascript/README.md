# Week 2 · Pages that respond

**This week:** posts drawn from data, a live word counter, a draft that survives a refresh, and the editor's notes.
**Topics:** JavaScript · DOM · events · localStorage · Bootstrap modal and collapse · transitions
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 14–15)

> If HTML is the magazine, JavaScript is the assistant who reacts when you do something. localStorage is a small notebook inside the browser: still there after a refresh.

**Rule this week:** plain JavaScript only: `var`, `function`, `for`, `if`. Modern syntax comes in Week 3.

---

## 1 · Together first

1. Your script files are ready with `TODO` steps: `web/js/buzz.js` (F1), `write.js` (F2), `my-posts.js` (F3).
   Add the scripts each page needs, at the comment "Week 2: add js/data.js…":

| Page | Scripts, in this order |
| --- | --- |
| `buzz.html` | `js/data.js`, `js/buzz.js` |
| `write.html` | `js/helpers.js`, `js/write.js` |
| `my-posts.html` | `js/data.js`, `js/my-posts.js` |

```html
<script src="vendor/bootstrap.bundle.min.js"></script>
<script src="js/data.js"></script>
<script src="js/buzz.js"></script>
```

2. `data.js` gives you `POSTS` (24) and `USERS` (5). `helpers.js` gives you `countWords(text)`. Try in the console (F12): `POSTS.length`, `countWords("Join the Robotics Club")`.
3. Agree one rule: **only `PUBLISHED` posts appear on the Buzz page** (18); **every status appears on My posts**.

---

## 2 · Your part

### F1 · Read → `web/js/buzz.js`

1. Delete your 8 typed cards. Draw the **18 published posts** from `POSTS` with a `for` loop.
2. Filter as the user types in the search box (titles, `input` event) and when the category changes (`change` event). Show "3 posts found".
3. Clicking a card opens a **Bootstrap modal** with the title, writer and reading time.

```js
function showPosts(list) {
  var grid = document.getElementById("postGrid");
  grid.innerHTML = "";
  for (var i = 0; i < list.length; i++) {
    var post = list[i];
    grid.innerHTML += '<div class="card p-2" onclick="openPost(\'' + post._id + '\')">' +
      '<span>' + post.category + '</span>' +
      '<h5>' + post.title + '</h5>' +
      '<p>' + post.excerpt + '</p>' +
      '<p>' + post.readingTime + ' min read</p>' +
      '</div>';
  }
}
```

### F2 · Write → `web/js/write.js`

1. The supplied `countWords` and your `readingTime` show **"230 words · 2 min read"** on every key press.
2. **Save draft** needs only a title: keep `{ title, category, tags, body }` in localStorage under `"draft"`, and load it when the page opens.
3. **Submit for review** checks a 5–80 character title, a category, up to 3 tags and at least 100 words. Wrong → red message under that field. All good → the **"Sent for review" modal**, then clear the draft.

```js
function readingTime(words) {
  return Math.max(1, Math.ceil(words / 200));   // at least 1 minute
}

bodyBox.addEventListener("input", function () {
  var words = countWords(bodyBox.value);
  counter.textContent = words + " words · " + readingTime(words) + " min read";
});

function readTags(text) {                       // "Hackathon, Coding-Club"
  var parts = text.split(",");
  var tags = [];
  for (var i = 0; i < parts.length; i++) {
    var tag = parts[i].trim().toLowerCase();
    if (tag !== "") { tags.push(tag); }
  }
  return tags;                                  // ["hackathon", "coding-club"]
}
```

Practice text: paste `web/data/sample-post-230-words.txt` into the body.

### F3 · Review → `web/js/my-posts.js`

1. Draw Rahul's posts (`authorId === "u1"`) from `POSTS` with a loop.
2. Filter buttons show only posts with that status (`DRAFT`, `IN_REVIEW`, `PUBLISHED`).
3. A post with a `reviewNote` gets **View note**, a Bootstrap **collapse** with the editor's note. Add a small hover transition:

```css
.post-card { transition: transform 0.2s; }
.post-card:hover { transform: translateY(-3px); }
```

---

## 3 · Supplied for you

`web/js/data.js`, `web/js/helpers.js` with `countWords`, the 230-word sample text, and Bootstrap's modal and collapse.

---

## 4 · Done when

Start with no saved draft: F12 → Application → Local storage → clear.

- [ ] Search "hackathon" shows 3 posts; Clubs shows 4; a card opens its modal
- [ ] Pasting the 230-word sample shows **"230 words · 2 min read"**
- [ ] Save draft, then refresh: it's back; "Hackathon, Coding-Club" becomes `#hackathon #coding-club`
- [ ] Submit refuses "Hi" as a title, 4 tags or 42 words
- [ ] In review shows only p10; p05's note opens

## Check your work

**In the browser (everyone):** go through the "Done when" list above with Live Server and F12 → phone icon. That is your check this week.

**Optional, if Node.js is installed:** `node tools/check.js 2` in a terminal at the repo folder gives a ✓/✗ list for your files. You don't need Node until Week 4.

## 5 · Viva

1. Walk through what happens on each key press in the body box.
2. Why keep the draft in localStorage instead of a variable?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] one screenshot, e.g. `w02-f2-count.png`

Finished early? A "Clear draft" button. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
