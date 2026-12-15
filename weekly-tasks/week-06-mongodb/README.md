# Week 6 · A real database

**This week:** design the three collections, load the sample data with a seed script, and add indexes.
**Topics:** MongoDB · Mongoose schemas · CRUD · seed scripts · indexes
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 22–23)

> MongoDB is the magazine's filing cabinet. A collection is a drawer, a document is one filled-in page, a schema is the printed blank form, and an index is like the index at the back of a book.

---

## 1 · Together first

1. Start MongoDB on your laptop. Open **MongoDB Compass** → connect to `mongodb://127.0.0.1:27017`.
2. In `server/`, copy `.env.example` to `.env` (VS Code: right-click → Copy, Paste, rename).
3. Look at the supplied `db.js`, `seed/seed.js` (three gaps, one per owner) and `scripts/try-template.js`.

---

## 2 · Your part

Each of you fills in one model in `server/models/` (the file is there with `TODO` steps), fills one gap in `seed/seed.js`, and copies the try-template.

### F1 · Read → `models/Comment.js` · `scripts/try-comments.js`

1. Comment schema: `_id` (text), postId, userId, text (required, 1 to 300 characters), createdAt.
2. Index on `postId`. Fill **GAP 3** in `seed.js`.
3. Copy `try-template.js` to `try-comments.js`: create, find, update, delete a test comment.

### F2 · Write → `models/Post.js` · `scripts/try-posts.js`

1. Post schema with rules (below).
2. Indexes on `{ status: 1, category: 1 }` and `{ tags: 1 }`. Fill **GAP 2** in `seed.js`.
3. Copy the try-template for posts, then try a duplicate slug: it must fail.

```js
const postSchema = new mongoose.Schema({
  _id: String,                                            // "p10"
  title: { type: String, required: true, minlength: 5, maxlength: 80 },
  slug: { type: String, required: true, unique: true },
  category: { type: String, required: true,
              enum: ["TECH", "CLUBS", "PLACEMENTS", "CAMPUS"] },
  tags: [String],
  body: { type: String, required: true },
  words: Number, readingTime: Number, excerpt: String,
  authorId: { type: String, required: true },
  status: { type: String, default: "DRAFT",
            enum: ["DRAFT", "IN_REVIEW", "PUBLISHED"] },
  reviewNote: String,
  publishedAt: Date
}, { timestamps: true });

postSchema.index({ status: 1, category: 1 });
postSchema.index({ tags: 1 });
```

There's no 100-word rule here: drafts may be short, and Submit checks it.

### F3 · Review → `models/User.js` · `scripts/try-users.js`

1. User schema: `_id` (text), name, email (**unique**), role (WRITER or EDITOR), about. No password yet: Week 11 adds it.
2. The unique index on email comes from the schema. Fill **GAP 1** in `seed.js`.
3. Copy the try-template for users, then try a duplicate email: it must fail.

---

## 3 · Supplied for you

`db.js`, the seed data files, the `seed.js` outline and the try-template.

```
npm run seed
```

Expected output:

```
Connected to MongoDB: campusbuzz
Users 5 · Posts 24 · Comments 12
```

---

## 4 · Done when

Start from an empty `campusbuzz` database, then `npm run seed`.

- [ ] Compass shows 24 posts, 5 users, 12 comments, even after running the seed twice
- [ ] Each try-script prints its four steps
- [ ] Status "PINNED" fails validation; a duplicate slug or email fails
- [ ] Your index appears in Compass → Indexes

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 6
```

Start from: MongoDB running and `npm run seed` in server/. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

Part 1 checks your schemas and works even before MongoDB is running, so you can check your model first. Part 2 connects to your database.

## 5 · Viva

1. Which rules does your schema enforce, and when are they checked?
2. What does your index make faster?

## 6 · Before you leave

- [ ] Commit and push (`.env` must **not** appear in `git status`) · [ ] one line in `docs/milestones.md` · [ ] screenshot of Compass

Finished early? Use Compass "Explain" to see your index being used. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
