# Week 7 · API meets database

**This week:** switch your routes from arrays to MongoDB, so every post, comment and status change is still there after a restart.
**Topics:** Express + MongoDB · persistence · ownership checks · error handling
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 24–25)
**Checkpoint 2 is at the end of this week.**

> Until now the waiter wrote orders on a napkin that was thrown away every night. Now he writes them in the register.

---

## 1 · Together first

1. In `server.js`, uncomment `await require("./db").connectDB();`.
2. Change `demoAuth` to find the user in the database:

```js
const User = require("../models/User");

async function demoAuth(req, res, next) {
  const user = await User.findById(req.get("x-user-id"));
  if (!user) {
    return res.status(401).json({ message: "Please tell us who you are" });
  }
  req.user = user;
  next();
}
```

3. When **all three** of you have switched, delete `server/data/posts.js`, `users.js` and `comments.js`. **Keep the `.json` files**: `npm run seed` reads them.

`npm run seed` resets the data whenever you need.

---

## 2 · Your part

Routes become `async`. Wrap the body in `try { … } catch (error) { next(error); }`.

| Before (array) | After (MongoDB) |
| --- | --- |
| `posts.find((p) => p._id === id)` | `await Post.findById(id)` |
| `posts.filter(...)` | `await Post.find({ status: "PUBLISHED" })` |
| `posts.push(newPost)` | `await Post.create(newPost)` |

### F1 · Read → `server/routes/posts.js`

1. Use `find` (published, newest first), `findOne` by slug (published only), and `Comment.find` / `create`.
2. Add `?search=hackathon` (titles, ignoring capitals): `{ title: { $regex: search, $options: "i" } }`. `?tag=` becomes `find({ tags: tag })`.
3. Deleting a post also deletes its comments with `Comment.deleteMany({ postId })`.

### F2 · Write → `server/routes/write.js`

1. Create with `Post.create` and the supplied `nextPostId(Post)`; a slug that already exists → **409**.
2. Edit and submit: find the post, then check owner (403) and status (409) **before** changing anything.
3. Submit checks 100 words, sets IN_REVIEW and clears the note. Save with `post.save()`.

```js
router.put("/:id", demoAuth, validatePost, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (post === null) {
      return res.status(404).json({ message: "Post not found" });
    }
    if (post.authorId !== req.user._id) {
      return res.status(403).json({ message: "You can edit only your own posts" });
    }
    if (post.status !== "DRAFT") {
      return res.status(409).json({ message: "Only drafts can be edited" });
    }
    post.title = req.body.title;
    post.category = req.body.category;
    post.tags = req.body.tags;
    post.body = req.body.body;
    addExtras(post);                 // words, reading time, preview
    await post.save();
    res.json(post);
  } catch (error) {
    next(error);
  }
});
```

### F3 · Review → `server/routes/review.js`

1. My posts with `Post.find({ authorId })`, newest first.
2. Publish sets the status and `publishedAt`; Send back sets DRAFT and the note.
3. Pass database errors to the error handler with `next(error)`.

---

## 3 · Supplied for you

`nextPostId()` in `utils/text.js`, and `npm run seed` to reset the data.

---

## 4 · Done when

`npm run seed`, then test in this order.

- [ ] A new post survives a restart; deleting p19 also deletes its comment (12 → 11)
- [ ] Rahul edits p05 → 200 with a new word count; Ananya → **403**; p10 → **409**
- [ ] p10 published survives a restart; `?search=hackathon` now gives 4
- [ ] A second post titled "Git in 10 minutes: the six commands I use daily" → **409**

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 7
```

Start from: npm run seed, then npm run dev. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. Why check the owner and the status before changing anything?
2. Why is a repeated title a 409 and not a 400?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot of the 409 in Postman

Finished early? Show how many comments each post has, with `countDocuments`. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
