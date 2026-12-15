# Week 5 · An API that checks every request

**This week:** middleware so the API refuses bad posts, knows who is asking, logs every request and always replies with a clear message.
**Topics:** validation · error handling · logging · authentication middleware
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 20–21)

> Middleware is like airport checks: ID, then security, then boarding pass. Each one either stops you or says "next".

---

## 1 · Together first → `server/middleware/demoAuth.js`

Every middleware file is already in `server/middleware/` with `TODO` steps. Fill in yours.

`demoAuth` reads a user id from the `x-user-id` header and sets `req.user`, else **401**. `requireEditor` replies **403** to anyone who isn't the editor.

```js
const users = require("../data/users");

function demoAuth(req, res, next) {
  const user = users.find((u) => u._id === req.get("x-user-id"));
  if (!user) {
    return res.status(401).json({ message: "Please tell us who you are" });
  }
  req.user = user;
  next();
}

function requireEditor(req, res, next) {
  if (req.user.role !== "EDITOR") {
    return res.status(403).json({ message: "Only the editor can do this" });
  }
  next();
}

module.exports = { demoAuth, requireEditor };
```

This only **pretends** someone is logged in (anyone can type an id). Week 11 replaces it with real login.

In `server.js`: `logger` runs **first**, `errorHandler` **last**. Reading stays public: the Buzz list, a post, its comments.

In Postman, add a header: `x-user-id` = `u1` (Rahul), `u2` (Ananya) or `u5` (Editor).

---

## 2 · Your part

Every middleware does one of two things: **reply** (which stops the request) or call **`next()`**.

### F1 · Read → `middleware/validateComment.js` · `routes/posts.js`

1. A comment is 1 to 300 characters after trimming (else **400**), on a published post only (else **404**).
2. Posting a comment needs `demoAuth`; the comment's user comes from `req.user`.
3. Add `DELETE /api/posts/:id` for the editor only (`demoAuth, requireEditor`), and add it to `docs/openapi.js`.

### F2 · Write → `middleware/validatePost.js` · `errorHandler.js`

1. `validatePost` for Save (POST and PUT): title 5 to 80 characters, one of the four categories, up to 3 tags: else **400**.
2. Edit and submit: only the post's writer (else **403** "You can edit only your own posts"), and only while it's a draft (else **409** "Only drafts can be edited"). The author comes from `req.user`, never the body.
3. `errorHandler(err, req, res, next)`: any unexpected error becomes `{ message }` with status **500**.

```js
const CATEGORIES = ["TECH", "CLUBS", "PLACEMENTS", "CAMPUS"];

function validatePost(req, res, next) {
  const title = String(req.body.title || "").trim();
  const tags = req.body.tags || [];
  if (title.length < 5 || title.length > 80) {
    return res.status(400).json({ message: "Title needs 5 to 80 characters" });
  }
  if (!CATEGORIES.includes(req.body.category)) {
    return res.status(400).json({ message: "Choose one of the four categories" });
  }
  if (!Array.isArray(tags) || tags.length > 3) {
    return res.status(400).json({ message: "Use up to 3 tags" });
  }
  next();
}

router.post("/", demoAuth, validatePost, createPost);   // who? → valid? → do it
```

### F3 · Review → `middleware/logger.js` · `routes/review.js`

1. `logger` prints one line per request: time, method, address, user.

```
10:15:21  PUT /api/posts/p10/status  user=u5
```

2. My posts uses `req.user`; the review queue and status changes need `requireEditor`.
3. Sending back needs a note of 5 or more characters: else **400** "Tell the writer what to change".

---

## 3 · Supplied for you

Nothing new. These are short functions you write yourselves.

---

## 4 · Done when

Restart the server. Send `x-user-id` u1 (Rahul), u2 (Ananya) or u5 (editor).

- [ ] No header → **401**; Rahul (u1) publishing p10 → **403**
- [ ] A 4-letter title → **400**; 4 tags → **400**; Ananya submitting p24 (61 words) → **400**
- [ ] Ananya editing p05 → **403**; Rahul editing p10 → **409**; a comment on p10 → **404**
- [ ] Send back with no note → **400**
- [ ] One log line per request; a crash returns JSON, not an HTML page

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 5
```

Start from: a restarted server. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is the difference between 400, 401, 403 and 409? Give a CampusBuzz example of each.
2. Why is demoAuth not real security, and why must the author come from `req.user`?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot of a 403 or 409 in Postman

Finished early? Log how many milliseconds each request took. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
