# Week 10 · React meets your API

**This week:** connect React to your API: real posts, real comments and real reviews, with loading states, pages and filters.
**Topics:** API calls · CRUD from React · loading and errors · pagination · filtering
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 30–31)
**Checkpoint 3 is at the end of this week.**

> Until now the magazine was a printed sample. Now it's live: the editor clicks Publish and every reader sees the post a moment later.

---

## 1 · Together first

1. In `server/`: `npm install cors`, then uncomment the two `cors` lines in `server.js`.
2. Make sure `server/.env` has `CLIENT_ORIGIN=http://localhost:5173`.
3. Two terminals: `server/` → `npm run dev` (port 5000), `client/` → `npm run dev` (port 5173).
4. Put `<ViewingAs />` in the Navbar: Guest, Rahul, Ananya or Editor, until Week 11.
5. From now on, load data with the supplied `api()` instead of `/data/*.json`:

```js
import { api } from "../api.js";

const reply = await api("/api/posts?page=1&category=TECH");
const post = await api("/api/posts", { method: "POST", body: { title, category, tags, body } });
```

If the server says no (400, 403, 409…), `api()` throws an error whose `message` is the server's message. Show it.

---

## 2 · Your part

### F1 · Read → `BuzzPage` · `PostPage` · `EditorPostsPage`

1. Posts from the API, **8 per page** (add `?page=` to your API and connect the supplied `<Pager />`); the category filter and clickable tags call the API.
2. Post page: comments from the API; an **Add comment** box for logged-in users only (not Guest).
3. Editor: a **Delete** button for posts (DELETE, after a `confirm`).

Without `?page`, keep replying with the plain list (Weeks 4–7 still work). With `?page=2`, reply:

```json
{ "posts": [ …8 posts… ], "page": 2, "totalPages": 3 }
```

```js
const page = Number(req.query.page);
const total = await Post.countDocuments(filter);
const posts = await Post.find(filter).sort({ publishedAt: -1 }).skip((page - 1) * 8).limit(8);
res.json({ posts: posts, page: page, totalPages: Math.ceil(total / 8) });
```

### F2 · Write → `WritePage.jsx`

1. **Save draft** sends POST the first time, then PUT; **Submit** sends `PUT …/submit` and shows "Sent for review · p25".
2. On 400, 403 or 409, show the server's message and **keep** the text.
3. A sent-back post opens in Write from My posts: edit it, then submit again.

### F3 · Review → `MyPostsPage` · `ReviewPage`

1. My posts from `GET /api/my-posts`, with the editor's notes and an **Edit** link on drafts.
2. The review queue from `GET /api/review-queue`.
3. **Publish**, or **Send back** with a note box; then reload the list.

---

## 3 · Supplied for you

`client/src/api.js`, `ViewingAs.jsx` (the temporary user switch) and `Pager.jsx`.

---

## 4 · Done when

`npm run seed`, viewing as Rahul unless it says otherwise.

- [ ] Buzz shows "Page 1 of 3"; Tech shows 5; #beginners shows 4
- [ ] Rahul submits a new post: p25, and the queue shows 4
- [ ] As Guest there's no comment box
- [ ] Editor sends p17 back ("Add the date."); Ananya edits and resubmits; the editor publishes it
- [ ] Server off → an error with **Try again**, not a blank page

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 10
```

Start from: npm run seed, then the server running. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What happens between clicking "Submit for review" and seeing the confirmation?
2. Who decides that a page has 8 posts: React or the server?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot `w10-f3-review.png`

Finished early? Let the editor delete a single comment. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
