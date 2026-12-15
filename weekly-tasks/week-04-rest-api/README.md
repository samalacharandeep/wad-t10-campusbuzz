# Week 4 · My first API

**This week:** the CampusBuzz server: an Express API that sends posts, accepts new ones and moves them through review, tested in Postman and documented in Swagger.
**Topics:** Node.js · Express · GET POST PUT DELETE · status codes · Postman · Swagger
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 18–19)

> An API is a restaurant's menu: the list of things you may ask for. Express is the waiter. GET asks for something, POST adds something new, PUT changes it, DELETE removes it.

---

## 1 · Together first

```
cd server
npm install
npm run dev
```

1. Browser: http://localhost:5000/api/health → `{"status":"ok"}`
2. Browser: http://localhost:5000/api/posts → 18 published posts (the worked example)
3. Browser: http://localhost:5000/api/docs → the Swagger page with all **10 endpoints** already listed
4. Postman: make a collection called `CampusBuzz <your name>` and save `GET /api/health` in it.

Every endpoint is **stubbed**: it replies **501** "F2: not built yet — POST /api/posts" until its owner writes it. Data lives in arrays in `server/data/` this week; a restart resets them. MongoDB fixes that in Week 7.

---

## 2 · Your part

### F1 · Read → `server/routes/posts.js`

1. `GET /api/posts` is done for you (published only, newest first, `?category=TECH`). Add `?tag=beginners`.
2. Write `GET /api/posts/:slug`: **404** unless the post is published.
3. Write `GET` and `POST /api/posts/:id/comments`, for **published posts only** (else 404). Save your requests in Postman.

```js
router.get("/:slug", (req, res) => {
  const post = posts.find((p) => p.slug === req.params.slug && p.status === "PUBLISHED");
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }
  res.json(post);
});
```

### F2 · Write → `server/routes/write.js`

1. `POST /api/posts` saves a new **DRAFT**. The supplied `addExtras(post)` adds words, reading time, slug and preview; the next id is **p25**; reply **201**.
2. `PUT /api/posts/:id` saves changes to a draft (`addExtras` again; the slug stays the same).
3. `PUT /api/posts/:id/submit`: at least 100 words (else **400** "Write at least 100 words"), then DRAFT → IN_REVIEW, and the editor's old note is cleared.

Postman · POST http://localhost:5000/api/posts · Body → raw → JSON (paste the text of `web/data/sample-post-230-words.txt` as the body):

```json
{
  "authorId": "u1",
  "title": "Robotics Club open day",
  "category": "CLUBS",
  "tags": ["robotics", "open-day"],
  "body": "The Robotics Club is … (the 230-word sample)"
}
```

Expected reply: `_id: "p25"`, `slug: "robotics-club-open-day"`, `words: 230`, `readingTime: 2`, `status: "DRAFT"`.

### F3 · Review → `server/routes/review.js`

1. `GET /api/my-posts?userId=u1` returns Rahul's posts, every status, newest first.
2. `GET /api/review-queue` lists posts IN_REVIEW, **oldest first**.
3. `PUT /api/posts/:id/status`: publish, or send back to Draft with a note. Only from IN_REVIEW, else **409**.

```json
{ "status": "PUBLISHED" }
{ "status": "DRAFT", "note": "Add the venue." }
```

Publish sets `status` and `publishedAt`. Send back sets `status: "DRAFT"` and `reviewNote`.

---

## 3 · Supplied for you

`server.js`, the data arrays, the stubbed route files (each endpoint replies 501 until you write it), the worked `GET /api/posts`, `addExtras()` in `utils/text.js`, and the Swagger page at `/api/docs`.

---

## 4 · Done when

Restart the server first (arrays reset). Test in this order.

- [ ] 18 posts; `?category=TECH` gives 5; `?tag=beginners` gives 4; an unknown slug gives 404
- [ ] The sample post returns **201**: p25, 230 words, reading time 2, DRAFT
- [ ] Submitting it moves it to In review
- [ ] Rahul now has 6 posts; the queue has 4; publishing p10 makes the posts list 19
- [ ] Publishing p01 → **409**
- [ ] Swagger shows 10 endpoints; each of you exports a Postman collection into `postman/`

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 4
```

Start from: a restarted server (cd server, npm run dev). Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. Which HTTP method does each of your endpoints use, and why?
2. Why does the server count the words and set the status, instead of trusting the browser?

## 6 · Before you leave

- [ ] Commit and push, **including `server/package-lock.json`** (npm made it; commit it, never delete it) · [ ] one line in `docs/milestones.md` · [ ] screenshot of Postman, e.g. `w04-f2-201.png`

Finished early? Add `?search=hackathon` to the posts list. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
