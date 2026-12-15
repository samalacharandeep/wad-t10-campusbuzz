# Week 13 · Going live

**This week:** put CampusBuzz online so anyone can use it on a phone, with a container, a CI pipeline and logs.
**Topics:** cloud hosting · Docker · GitHub Actions · environments · monitoring
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 36–37)
**Checkpoint 4 is at the end of this week.**

> Docker is a lunchbox: your API packed with Node and everything it needs, so it runs the same on any machine.

```
Phone → Vercel (React) → Render (Express) → MongoDB Atlas
```

---

## 1 · Together first

1. **Docker is part of the syllabus this week, for everyone.** Install Docker Desktop (docker.com; on Windows it asks to turn on WSL 2: say yes and restart). Check in a terminal: `docker --version`. If your laptop can't run it, tell your faculty before the lab: use a lab machine.
2. Create the **MongoDB Atlas** database your faculty names, and seed it **once** from your laptop:
   - In `server/.env`, for now: set `MONGODB_URI` to the Atlas address, and add three lines: `NODE_ENV=production`, `EDITOR_PASSWORD=…`, `DEMO_WRITER_PASSWORD=…` (two different strong passwords, 10+ characters).
   - Run `npm run seed` in `server/`.
   - Put `server/.env` back: your local `MONGODB_URI`, and delete the three lines. (`.env` is never committed.)
3. Online, **nobody** uses `Campus@123`: it is public, so it is for your laptop only. The seed refuses to run online without the two passwords. Share them only with your faculty, never in the README or the repo.
4. The data online is the same made-up sample data (`.test` emails). Never seed real student details.
5. The seed **wipes** the database. Run it only on your laptop and this class Atlas database.
6. Check the **Actions** tab on GitHub: `ci.yml` already tests every push.
7. Check that `server/package-lock.json` and `client/package-lock.json` are committed: `git ls-files "*package-lock.json"` must list both. The Dockerfile's `npm ci` and Render need them.
8. Order: deploy the server → then the client → then put the client's address in `CLIENT_ORIGIN`.

---

## 2 · Your part

### F1 · Read → `server/Dockerfile` · `server/.dockerignore`

F1 writes these two files; **every member** builds and runs the container once on their own laptop and can explain each line.

1. Write the Dockerfile, and a `.dockerignore` with two lines: `node_modules` and `.env`.

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

2. In a terminal in `server/` (Docker Desktop must be running):

```
docker build -t campusbuzz-api .
docker run -p 5000:5000 --env-file .env -e MONGODB_URI=mongodb://host.docker.internal:27017/campusbuzz campusbuzz-api
```

   Inside a container, `127.0.0.1` means the container itself, so the `-e` part points it at the MongoDB on your laptop (`host.docker.internal`).

3. Open http://localhost:5000/api/health: it answers from the container. Stop it with Ctrl+C.

### F2 · Write → `client/` on Vercel

1. Vercel → New project → your repo → Root directory `client`.
2. Environment variable `VITE_API_URL` = your Render address.
3. Test the whole journey on your phone with a **new** writer account.

### F3 · Review → `server/` on Render

1. Render → New Web Service → your repo → Root directory `server`, start command `npm start`.
2. Environment: `MONGODB_URI`, a **new** `JWT_SECRET`, `EDITOR_PASSWORD`, `DEMO_WRITER_PASSWORD`, `CLIENT_ORIGIN` (your Vercel address), `NODE_ENV=production`.
3. Health check path `/api/health`. Watch your log lines in the **Logs** tab.

---

## 3 · Same code, different settings

| Variable | Laptop (`.env`) | Online | Set in |
| --- | --- | --- | --- |
| MONGODB_URI | local MongoDB | Atlas address (secret) | Render |
| JWT_SECRET | your own random text | a new one (secret) | Render |
| CLIENT_ORIGIN | http://localhost:5173 | your Vercel address | Render |
| EDITOR_PASSWORD | not needed (Campus@123) | a strong secret | Render, and the one-time seed |
| DEMO_WRITER_PASSWORD | not needed (Campus@123) | another strong secret | Render, and the one-time seed |
| VITE_API_URL | http://localhost:5000 | your Render address | Vercel |

## 4 · Supplied for you

`.github/workflows/ci.yml`, `server/test/health.test.js`, `client/vercel.json`. `withDemoPasswords()` already reads `EDITOR_PASSWORD` and `DEMO_WRITER_PASSWORD` online.

---

## 5 · Done when

Freshly seeded Atlas database.

- [ ] The live address works on a phone
- [ ] A new writer signs up and submits a post online; the editor publishes it
- [ ] Online, neither the editor nor Rahul can log in with Campus@123
- [ ] No password is in the README or the repo
- [ ] Render shows `/api/health` healthy with your log lines
- [ ] GitHub Actions is green
- [ ] Each of you has built and run the container: `/api/health` answers from it

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 13 https://your-api.onrender.com https://your-app.vercel.app
```

Start from: your live addresses. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 6 · Viva

1. What is the difference between your `.env` and the settings on Render?
2. What does your CI check on every push?

## 7 · Before you leave

- [ ] Commit and push · [ ] live links in the README · [ ] one line in `docs/milestones.md`

Finished early? Add a CI badge to the README. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
