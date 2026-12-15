# Week 3 · Data loaded with fetch

**This week:** load posts from JSON files with `fetch`, show loading and error states, and tidy your code with ES6.
**Topics:** ES6+ · arrow functions · destructuring · spread · template literals · async/await · fetch
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 16–17)
**Checkpoint 1 is at the end of this week.**

> fetch is like ordering food online: you order, you wait (loading), and it either arrives or you get "sorry, try again" (error).

---

## 1 · Together first

1. Stop using `data.js`: remove its `<script>` line from `buzz.html` and `my-posts.html`. Keep `helpers.js` on `write.html`.
2. Your data now comes from `web/data/posts.json` and `web/data/users.json`.
3. Always open pages with **Live Server**. `fetch` does not work when the address starts with `file://`.

---

## 2 · Your part

### F1 · Read → `web/js/buzz.js`

1. `loadPosts()` with `async` / `await`: a spinner first, then the cards.
2. If it fails: "Sorry, posts could not be loaded. Please try again." and a **Try again** button.
3. Rewrite your card code with an **arrow function**, a **template literal** and **destructuring**.

```js
const loadPosts = async () => {
  showLoading();
  try {
    const response = await fetch("data/posts.json");
    if (!response.ok) {
      throw new Error("Not found");
    }
    const posts = await response.json();
    showPosts(posts.filter((post) => post.status === "PUBLISHED"));
  } catch (error) {
    showError("Sorry, posts could not be loaded. Please try again.");
  }
};

const cardHtml = ({ title, category, excerpt, readingTime }) => `
  <div class="card p-2">
    <span>${category}</span>
    <h5>${title}</h5>
    <p>${excerpt}</p>
    <p>${readingTime} min read</p>
  </div>`;
```

### F2 · Write → `web/js/write.js`

1. **Edit mode:** `write.html?id=p05` fetches the posts and fills the form with that draft.
2. Update the draft with **spread**: `draft = { ...draft, title: newTitle }`.
3. Use arrow functions and destructuring in your form code.

```js
const id = new URLSearchParams(location.search).get("id");   // "p05"
```

### F3 · Review → `web/js/my-posts.js`

1. `loadMyPosts()` with fetch, a spinner and an error message.
2. Sort newest first with an arrow function:
   `posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))`
3. Use destructuring and template literals to draw each card.

---

## 3 · Supplied for you

`web/data/posts.json` and `web/data/users.json`.

---

## 4 · Done when

Open with Live Server, no saved draft.

- [ ] Each data page shows a spinner, then its data
- [ ] Rename `posts.json` → the error and **Try again** show (rename it back!)
- [ ] `write.html?id=p05` opens with p05's title and shows **350 words**
- [ ] Each of you uses an arrow function, destructuring and a template literal; F2 also uses spread

## Check your work

**In the browser (everyone):** go through the "Done when" list above with Live Server and F12 → phone icon. That is your check this week.

**Optional, if Node.js is installed:** `node tools/check.js 3` in a terminal at the repo folder gives a ✓/✗ list for your files. You don't need Node until Week 4.

## 5 · Viva

1. What exactly does `await` wait for?
2. Why should users see a loading state?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot `w03-f1-error.png`

Finished early? Show "posted 3 days ago" on each card. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
