# server/ · the CampusBuzz API (Weeks 4–13)

Open a terminal in this folder, then:

```
npm install
npm run dev
```

Check it works: open http://localhost:5000/api/health in the browser. You should see `{"status":"ok"}`.

API docs: http://localhost:5000/api/docs (all 10 Week 4 endpoints are listed already).

Every endpoint you haven't built yet replies **501** with a message like `F2: not built yet — POST /api/posts`. That is your to-do list.

## What is in here

| File or folder | What it is | Who changes it |
| --- | --- | --- |
| `server.js` | Starts the API. Lines marked "Week N" are switched on in that week. | Together |
| `routes/posts.js` | Published posts, one post, comments (and DELETE in Week 5) | F1 · Read |
| `routes/write.js` | Create, edit and submit drafts | F2 · Write |
| `routes/review.js` | My posts, review queue, publish or send back | F3 · Review |
| `routes/auth.js` | Week 11 signup (F2) and login (F1) | F1, F2 |
| `middleware/` | Week 5 checks, Week 11 login checks (starters with TODOs) | Each owner |
| `models/` | Week 6 Mongoose schemas (starters with TODOs) | Each owner |
| `docs/openapi.js` | The Swagger page | F1 adds DELETE in Week 5 |
| `data/` | Sample data as arrays (Weeks 4–6) | Nobody. Delete the `.js` files in Week 7; keep the `.json`. |
| `db.js`, `seed/seed.js`, `scripts/try-template.js` | Database helpers (Week 6) | Fill the seed gaps |
| `utils/text.js` | `addExtras()` (words, reading time, slug, preview), `nextPostId()` | Nobody |
| `utils/demoPasswords.js` | `withDemoPasswords()` for the Week 11 seed | Nobody |
| `test/health.test.js` | The test CI runs (Week 13) | Nobody |

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the API on port 5000 and restarts when you save |
| `npm run seed` | Empties the database and loads the sample data again (Week 6 onwards) |
| `npm test` | Runs the tests |

After your first `npm install`, commit `package-lock.json`. Never delete it: the Week 13 Dockerfile needs it.
