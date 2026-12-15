# Week 1 · Four responsive pages

**This week:** CampusBuzz's first four pages, looking right on a phone and on a laptop.
**Topics:** HTML5 · CSS3 · Bootstrap · Flexbox · Grid · media queries. **No JavaScript this week.**
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) · [Write and My posts](screens/see-it-2.png) · [the sketches](wireframes/) (handbook pages 11–13)

> **This week you only need `web/` and this folder.** Ignore `server/`, `client/`, `.github/` and `tools/` for now: they come later.

> HTML is the building. CSS and Bootstrap are the paint and furniture. Responsive design is furniture that rearranges itself when the room is small.

### How to read this page

Each page below is built in small steps, the same way every time:

1. **Start here**: the smallest thing that works. Do it, save, look at it in the browser.
2. **Then**: add one thing at a time, checking the browser after each.
3. **Finished**: what the page shows at the end of the week.

Get "Start here" working before you read further. Copy, change, look: that is how everyone learns HTML.

**The sketches are layout references, not pixel-perfect designs.** Match the boxes and their order. Your colours, fonts, spacing and styling are your choice.

---

## 1 · Together first: the home page (whole squad, about 30 min)

Lead: create the repo from the template (see the main README). Everyone: clone it, then in VS Code right-click `web/index.html` → **Open with Live Server**.

**Start here**

1. Open `web/index.html`. The navbar and the heading "What's buzzing on campus" are already there.
2. Under "Browse by category", add **one** tile: the Tech icon with its name.

```html
<div class="col-6 col-md-3">
  <div class="p-3 bg-white rounded-3 text-center">
    <img src="images/tech.svg" alt="Tech" width="48">
    <p class="mb-0">Tech</p>
  </div>
</div>
```

Put it inside `<div class="row g-3"> … </div>` under the heading. Save and look.

**Then**

3. Copy the tile three times: Clubs (`clubs.svg`), Placements (`placements.svg`), Campus life (`campus-life.svg`). Change the picture, the alt text and the name.
4. In the banner, add two buttons: **Read the Buzz** (`href="buzz.html"`) and **Write a post** (`href="write.html"`).
5. Make the window narrow (F12 → phone icon): `col-6 col-md-3` gives 2 tiles per row on a phone, 4 on a laptop.

**Finished:** a banner with two buttons and four category tiles. Commit and push together: `W1 together: home page`.

![Home](wireframes/home.png)

---

## 2 · Your part

Your page is already there with the navbar, a heading and `TODO` comments: `buzz.html`, `write.html` or `my-posts.html`. Replace each `TODO` with your HTML. Keep the `id="..."` names: Week 2 uses them.

### F1 · Read → `web/buzz.html`

**Start here: one card**

1. Inside `<div id="postGrid" class="post-grid">`, write **one** post card:

```html
<article class="card p-3">
  <span class="text-uppercase small fw-bold">Campus life</span>
  <h3 class="h5">New cycle stand near Block C</h3>
  <p>A new cycle stand with space for forty cycles has been built…</p>
  <p class="small">#cycles #notices</p>
  <p class="small text-muted">Divya · 5 Dec · 1 min read</p>
</article>
```

2. Save and look. Name each part out loud: category, title, preview, tags, writer · date · reading time.

**Then**

3. Copy it to make a **second** card with the next post from the [sketch](wireframes/buzz.png). Two cards now sit one above the other.
4. Turn the cards into a grid. Add this to `css/style.css`, save, and widen the window:

```css
.post-grid {
  display: grid;
  grid-template-columns: 1fr;          /* phone: 1 per row */
  gap: 16px;
}
@media (min-width: 992px) {
  .post-grid {
    grid-template-columns: repeat(4, 1fr);   /* laptop: 4 per row */
  }
}
```

5. Add cards until you have **8**, newest first, as in the sketch.
6. Above the grid, inside `<div class="search-bar">`: a search box and a category dropdown side by side. Each gets a `<label>`. Dropdown options: All categories, Tech, Clubs, Placements, Campus life. Keep `id="searchBox"` and `id="categorySelect"`. Side by side with Flexbox:

```css
.search-bar {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;   /* they stack on a narrow phone */
}
```

**Finished:** a search row and 8 cards, 1 per row on a phone and 4 on a laptop. The search does nothing yet (Week 2).

![Buzz](wireframes/buzz.png)

### F2 · Write → `web/write.html`

**Start here: two fields**

1. Inside `<form id="postForm">`, write a **Title** and a **Body**, each with a label:

```html
<div class="mb-3">
  <label class="form-label" for="title">Title *</label>
  <input class="form-control" id="title" placeholder="5 to 80 characters">
</div>
<div class="mb-3">
  <label class="form-label" for="body">Body *</label>
  <textarea class="form-control" id="body" rows="10"
            placeholder="Write your post here. Leave an empty line between paragraphs."></textarea>
</div>
```

2. Save and look. Click a label: the cursor jumps into its box. That is what `for` and `id` do.

**Then**

3. Between Title and Body, add **Category** (a `<select id="category">`: Choose a category, Tech, Clubs, Placements, Campus life) and **Tags** (`<input id="tags" placeholder="up to 3, e.g. hackathon, events">`). Same pattern: a label, then the field.
4. Under the body, the line "0 words · 1 min read" is already there. Add two buttons, `type="button"`: **Save draft** (`id="saveDraft"`) and **Submit for review** (`id="submitPost"`). They do nothing yet.
5. Fill the **Before you submit** box on the right: Save draft needs only a title. Submit also needs one of the four categories, up to 3 tags and at least 100 words.

**Finished:** a labelled form (title, category, tags, body), the word-count line, two buttons, and the rules box beside it on a laptop and below it on a phone (`col-lg-8` / `col-lg-4` already do that).

![Write](wireframes/write.png)

### F3 · Review → `web/my-posts.html`

**Start here: one card with a badge**

1. Inside `<div id="postList">`, write **one** post card:

```html
<article class="card p-3 mb-3 d-flex flex-row justify-content-between align-items-center">
  <div>
    <h3 class="h6 mb-1">Code Sprint 2026: a 24-hour hackathon this Saturday</h3>
    <p class="small text-muted mb-0">Clubs · 8 Dec · 450 words</p>
  </div>
  <span class="badge bg-warning text-dark">In review</span>
</article>
```

2. Save and look. `d-flex` is Flexbox: details on the left, the badge on the right.

**Then**

3. Add Rahul's other 4 posts, newest first. Change the badge colour for each status: Draft grey (`bg-secondary`), In review amber (`bg-warning text-dark`), Published green (`bg-success`).
   - My first React app: three mistakes I made · Tech · 3 Dec · 350 words · **Draft**, with a "View note" link under the details
   - Library now open till midnight during exams · Campus life · 13 Nov · 103 words · **Published**
   - Git in 10 minutes: the six commands I use daily · Tech · 12 Nov · 212 words · **Published**
   - Cracking the aptitude round: a 4-week plan · Placements · 11 Nov · 285 words · **Published**
4. Above the list, four filter buttons: All, Draft, In review, Published (Bootstrap `btn btn-outline-secondary`). They do nothing yet.
5. On a narrow phone, long titles can push the badge off the card: add `flex-wrap` and `gap-2` to the card's classes if that happens.

**Finished:** four filter buttons and Rahul's 5 posts, each with the right coloured badge.

![My posts](wireframes/my-posts.png)

---

## 3 · Supplied for you

- `web/index.html`, `buzz.html`, `write.html`, `my-posts.html`: the navbar, headings and `TODO` comments. The navbar's ☰ button works through `vendor/bootstrap.bundle.min.js`, so you write **no JavaScript** this week.
- `web/css/style.css` with CampusBuzz colours. Add your own styles below them.
- Four category icons in `web/images/`.

---

## 4 · Done when (this week's deliverable)

Open each page with Live Server. Press F12 → phone icon → set the width to 360.

- [ ] All four pages open from the navbar
- [ ] At 360 px nothing scrolls sideways, and the navbar folds into ☰
- [ ] Buzz: 8 cards, 1 per row on a phone, 4 on a laptop
- [ ] Write: four labelled fields, the word-count line and two buttons
- [ ] My posts: Rahul's 5 posts with grey, amber and green badges
- [ ] Every form field has a label; every icon has alt text

Not done yet? That's fine: show your faculty how far you got ("Start here" plus some "Then" steps) and finish before Week 2.

## Check your work

**In the browser (everyone):** go through the "Done when" list above with Live Server and F12 → phone icon. That is your check this week.

**Optional, if Node.js is installed:** `node tools/check.js 1` in a terminal at the repo folder gives a ✓/✗ list for your files. You don't need Node until Week 4.

## 5 · Viva

1. Where did you use Flexbox, and where Grid? Why each?
2. Which lines of CSS change your page between a phone and a laptop?

## 6 · Before you leave

- [ ] Commit and push, e.g. `W1 F1: buzz page with 4-column grid`
- [ ] One line in `docs/milestones.md`
- [ ] One screenshot in `docs/screenshots/`, e.g. `w01-f1-phone.png`

Finished early? Make an "About CampusBuzz" page. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)

![see-it-2](screens/see-it-2.png)
