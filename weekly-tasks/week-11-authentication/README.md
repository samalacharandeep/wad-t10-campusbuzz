# Week 11 · Real accounts: signup and login

**This week:** replace "Viewing as" with real signup and login: hashed passwords, JWT tokens and role checks.
**Topics:** signup · login · bcrypt · JWT · protected routes · roles
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 32–33)

> A JWT is like your college ID card. You get it after proving who you are. It shows your name and role, it's checked at every door, and nobody can change it without the signature breaking.

---

## 1 · Together first

1. In `server/`: `npm install bcrypt jsonwebtoken`
2. In `server/.env`, set `JWT_SECRET=` to a long random text you make up.
3. In `seed.js`, GAP 1: use `withDemoPasswords(users)` (the comment shows how). `npm run seed`. Every demo user's password is now `Campus@123` (laptop only).
4. In `client/src/main.jsx`, wrap the app in `<AuthProvider>` (from `context/AuthContext.jsx`).
5. In `server.js`, uncomment the `/api/auth` line. `routes/auth.js` is there with `TODO` steps.

**Public:** the Buzz list, post pages, comment lists, signup and login. **Token needed:** writing, commenting, My posts and every editor route.

When login works: delete `demoAuth`, the `x-user-id` header in `api.js`, and `ViewingAs`.

---

## 2 · Your part

### F1 · Read → `server/routes/auth.js` (login) · `LoginPage.jsx`

1. `POST /api/auth/login`: find the user by email, `bcrypt.compare` the password with the stored hash, then `jwt.sign` a token with `_id`, `role` and `name` (8 hours).
2. Wrong email or wrong password: the **same** 401 message.
3. LoginPage: on success call `login(reply)` from `useAuth()`, then go to Buzz, or to the review queue for the editor.

The full login route is on handbook page 33.

### F2 · Write → `server/routes/auth.js` (signup) · `models/User.js` · `SignupPage.jsx`

1. Add a `passwordHash` field to the User schema.
2. `POST /api/auth/signup`: name 3+ characters, an email not already used (else **409**), a password of 8+ characters with a letter and a number. Save `await bcrypt.hash(password, 10)`. Role is always WRITER.
3. SignupPage: connect the supplied layout.

### F3 · Review → `server/middleware/auth.js` · `ProtectedRoute.jsx`

1. `requireAuth`: read the `Bearer` token, `jwt.verify` it, set `req.user` to `{ _id, role, name }`, else **401**. `requireRole("EDITOR")`: else **403**.
2. Replace `demoAuth` on every route.
3. `ProtectedRoute` sends guests to Login and blocks writers from `/editor`.

```js
function requireAuth(req, res, next) {
  const header = req.get("Authorization") || "";
  const token = header.replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: "Please log in" });
  }
}
```

---

## 3 · Supplied for you

`AuthContext.jsx`, the Login and Signup form layouts (no logic), and `withDemoPasswords()` for the seed.

---

## 4 · Done when

`npm run seed` (demo users get hashed passwords).

- [ ] Sign up as Meera (`meera@campusbuzz.test`, `Meera@2026`), log in and save a draft
- [ ] The same email again → **409**
- [ ] In Compass, Meera has a `passwordHash` starting `$2b$10$`
- [ ] Rahul can't open the editor pages; the editor can
- [ ] Postman: no token → **401**; Rahul's token publishing a post → **403**

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 11
```

Start from: npm run seed, then the server running. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is the difference between authentication and authorization?
2. Why store a hash instead of the password, and why one error message for both mistakes?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot `w11-f2-hash.png`

Finished early? Show "Hi, Meera" in the navbar. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
