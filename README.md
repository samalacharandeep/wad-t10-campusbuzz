# CampusBuzz · WAD Capstone

**The campus magazine app.** 14 weeks · one app · each of you owns one feature, from HTML all the way to a live full-stack MERN app.

> Rahul runs the Coding Club, and the hackathon is on Saturday. His poster on the notice board is buried by Tuesday. So he writes a post on CampusBuzz, the student editor sends it back once ("Add the venue."), and by evening it's Published. Two hundred students read it.

---

## Start here (Week 1, squad lead does steps 1–3)

1. Click **Use this template → Create a new repository**.
2. Name it **exactly** as on your squad card, e.g. `wad-a03-campusbuzz`. Choose **Private**.
3. **Settings → Collaborators** → invite your teammates and `bhapra` (faculty).
4. Everyone: clone the repo and open the folder in VS Code. Install the extensions VS Code suggests (Live Server and others).
5. Fill in [docs/team-and-features.md](docs/team-and-features.md) together. Commit and push.
6. Open [Week 1](weekly-tasks/week-01-responsive-website/README.md) and start.

Need help with Git? Use the **WAD GitHub Lab Guide** in the `wad-course` repo (`start-here/`).

---

## Where to look, week by week

You don't need to understand the whole repo now. Each stage uses one part of it:

| Weeks | Folder | You learn |
| --- | --- | --- |
| 1–3 | `web/` | HTML, CSS, Bootstrap, JavaScript |
| 4–7 | `server/` | Express, REST APIs, MongoDB |
| 8–9 | `client/` | React, routing, state |
| 10–12 | `client/` + `server/` | Connecting them, login, security |
| 13–14 | the whole repo | Going live, demo day |

In Week 1, ignore `server/`, `client/`, `.github/` and `tools/`.

---

## Who builds what

Each of you owns **one feature for all 14 weeks**: its page, its JavaScript, its API, its database model and its React screens.

| Feature | The desk | What it does | Week 1 page |
| --- | --- | --- | --- |
| **F1 · Read** | the reading room | The Buzz page, search, filters, post pages and comments; the editor removing posts | `web/buzz.html` |
| **F2 · Write** | the writing desk | Writing, editing and submitting posts, the rules a post must follow; signing up | `web/write.html` |
| **F3 · Review** | the editor's desk | My posts with their statuses, the review queue, publishing and sending back | `web/my-posts.html` |

The lead owns a feature too. All CampusBuzz squads have three members.

**The four rules of the magazine:** a draft needs a title (5 to 80 characters), a category and up to 3 tags; to submit, at least 100 words. The server adds the reading time (words ÷ 200, rounded up), the slug and a preview. Only published posts are public; writers edit only their own drafts. Draft → In review → Published: only the editor publishes, or sends a post back with a note.

---

## The 14 weeks

| Week | You build | Where you work | Handbook pages |
| --- | --- | --- | --- |
| 1 | [Four responsive pages](weekly-tasks/week-01-responsive-website/README.md) | `web/` | 11–13 |
| 2 | [Pages that react: search, word count, drafts](weekly-tasks/week-02-javascript/README.md) | `web/` | 14–15 |
| 3 | [Data loaded with fetch](weekly-tasks/week-03-es6-fetch/README.md) | `web/` | 16–17 |
| 4 | [My first API](weekly-tasks/week-04-rest-api/README.md) | `server/` | 18–19 |
| 5 | [An API that checks every request](weekly-tasks/week-05-middleware/README.md) | `server/` | 20–21 |
| 6 | [A real database](weekly-tasks/week-06-mongodb/README.md) | `server/` | 22–23 |
| 7 | [API meets database](weekly-tasks/week-07-backend-integration/README.md) | `server/` | 24–25 |
| 8 | [Hello, React](weekly-tasks/week-08-react/README.md) | `client/` | 26–27 |
| 9 | [Pages, addresses and a saved draft](weekly-tasks/week-09-routing-state/README.md) | `client/` | 28–29 |
| 10 | [React meets your API](weekly-tasks/week-10-fullstack-integration/README.md) | both | 30–31 |
| 11 | [Real accounts: signup and login](weekly-tasks/week-11-authentication/README.md) | both | 32–33 |
| 12 | [A security check-up](weekly-tasks/week-12-security/README.md) | both | 34–35 |
| 13 | [Going live](weekly-tasks/week-13-deployment/README.md) | online | 36–37 |
| 14 | [Demo day](weekly-tasks/week-14-showcase/README.md) | live app | 38 |

**Checkpoints:** end of Week 3, Week 7, Week 10 and Week 13. Your faculty checks the app running live.

### Every week has

- **What to build**, split into F1, F2, F3, with small code samples
- **Pictures** of the finished screens (`screens/`)
- **Done when**: the exact numbers to check
- **Check your work**: one command that tests your part and says what to fix
- **Viva**: the two questions you'll be asked

---

## Check your work

Every week's README ends with a **Done when** list. Weeks 1–3: check it in the browser. From Week 4 (when you install Node.js), one command does it for you:

```
node tools/check.js 4        # the week number, 0 to 14
```

```
CampusBuzz · Week 4 · My first API
  ✓ [F1] ?category=TECH gives 5
  ✗ [F2] It is p25, 230 words, reading time 2, DRAFT
      → got p25, 230 words, reading time 1, DRAFT
```

Green ✓ is done. Red ✗ says what it expected and what it got. Each line shows whose part it is.

Run the check for **this** week. An older week's check can show ✗ later on, because your code has moved on (for example, Week 3 replaces Week 2's `data.js`).

The check can't tell whether you understand your code, or whether the app works in every browser. That is what the live demo and your viva are for.

---

## What is in this repo

```
web/            Weeks 1–3   HTML, CSS, Bootstrap, JavaScript (open with Live Server)
server/         Weeks 4–13  Express API + MongoDB         → server/README.md
client/         Weeks 8–13  React app (Vite)              → client/README.md
weekly-tasks/   one folder per week: README + screens/
tools/check.js  the self-check for every week
docs/           team-and-features.md · milestones.md · TROUBLESHOOTING.md · screenshots/
postman/        Week 4 onwards: export your Postman collection here
.github/        CI: GitHub checks every push (the green ✓ on GitHub)
CampusBuzz Student Handbook.pdf   the full story with pictures
```

Every file you will write is already there, with your feature's name at the top and `TODO` steps inside. You fill them in; you don't hunt for where things go.

The sample data (24 posts, 5 people, 12 comments) is the **same** in `web/data`, `server/data` and `client/public/data`. Each part of the app reads its own copy. Don't edit it: your "Done when" numbers depend on it. All of it is made up (`.test` emails).

`CampusBuzz Starter Data.zip` is a clean copy of that data and the helpers. Use it only if you need to restore a file. Its contents are already in the folders above, so never unzip it over your work.

**The handbook and this README:** the handbook says `wad-capstone-template` and `wad-tNN-blogcms`. Those are old names. Use the names in this README: the CampusBuzz template, and your repo `wad-<squad>-campusbuzz` (e.g. `wad-a03-campusbuzz`).

---

## Every lab session

```
git pull                      # start: get your teammates' work
... build your part ...
git add .
git commit -m "W4 F2: POST /api/posts creates a draft"
git push                      # end: share your work
```

Then add one line to [docs/milestones.md](docs/milestones.md).

## Rules

- Work **only in your own feature's files**. Shared files (`index.html`, `App.jsx`, `server.js`): pull first, change little, push soon.
- Never commit `.env`, passwords or real student data. All sample data is made up.
- **Do** commit `package-lock.json` (in `server/` and `client/`). npm makes it; going live in Week 13 needs it.
- `Campus@123` is the demo password **on your laptop only**. Online, the editor and the demo writers get their own secret passwords (Week 13).
- Stuck? Look up your error in [docs/TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md). Still stuck after 15 minutes? Ask your squad, then your faculty.

## What you need on your laptop

| Tool | From | Week |
| --- | --- | --- |
| VS Code + Live Server | code.visualstudio.com | 1 |
| Git | git-scm.com | 1 |
| Node.js 22 LTS | nodejs.org | 4 (optional earlier, for the self-check) |
| Postman | postman.com | 4 |
| MongoDB Community Server + Compass | mongodb.com | 6 |
| Docker Desktop (on Windows it turns on WSL 2) | docker.com | 13 (required: install it in Week 12) |
