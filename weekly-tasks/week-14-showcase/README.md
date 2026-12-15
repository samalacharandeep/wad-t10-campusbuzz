# Week 14 · Demo day

**This week:** show the complete app live in 7 minutes, then explain your own feature in the viva.
**Pictures:** [demo day](screens/demo-day.png) (handbook page 38)

---

## The 7-minute demo: everyone speaks

| Time | Who | What to show |
| --- | --- | --- |
| 0:00 | Whole team | Rahul's poster, buried on the notice board. Open the live CampusBuzz on a phone. |
| 1:00 | F1 · Read | As a guest: search "hackathon", filter Clubs, open a post. Clear both filters, then show page 2. |
| 2:00 | F2 · Write | Sign up a new writer. Save a draft with tags; try submitting 42 words (refused); then submit a full post. |
| 3:15 | F3 · Review | As the editor, send it back with a note. As the writer, read the note, edit and submit again. As the editor, publish it. |
| 4:45 | F1 · Read | Logged in as the writer, comment on the new post. Click one of its tags. Show a writer refused an editor page. |
| 5:30 | Whole team | Vercel → Render → Atlas; the Swagger page; the green CI tick; the logs. |
| 6:30 | Whole team | One limitation and how you'd fix it. What each of you learnt. |

---

## Submit

- [ ] Repo tagged **v1.0** (`git tag v1.0` then `git push --tags`)
- [ ] README updated: what it does, live links, screenshots, how to run, demo **writer** emails (e.g. `rahul@campusbuzz.test`; the passwords go to your faculty privately, never in the README; never editor details), who built what, known limits
- [ ] `docs/milestones.md` complete for 14 weeks
- [ ] Postman collections in `postman/`; Swagger live; CI green
- [ ] Your `wad-labs` repo up to date

## Your feature in four sentences

> My feature is ______. A user can ______. The server checks that ______. The data lives in ______.

Good answers sound like: "Let me show you in the code." and "One weakness is …, and I'd fix it by …"

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 14
```

Start from: your finished repo. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## On the day

Open the live site 15 minutes early, log in once in each window (writer and editor), and keep a backup screen recording. If something breaks, stay calm and switch to it.

---

## The handbook pages for this week

![demo-day](screens/demo-day.png)
