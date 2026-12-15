# client/ · the CampusBuzz React app (Weeks 8–13)

Open a second terminal in this folder, then:

```
npm install
npm run dev
```

Open http://localhost:5173. You should see the navbar and the home page.

After your first `npm install`, commit `package-lock.json`.

## What is in here

| File | What it is | When |
| --- | --- | --- |
| `src/App.jsx` | Shows one page at a time. Week 9: becomes your routes. | Week 8 |
| `src/components/Navbar.jsx`, `src/pages/HomePage.jsx` | Built together | Week 8 |
| `public/data/*.json`, `public/images/` | Sample posts, users, comments and category icons | Weeks 8–9 |
| `src/api.js`, `src/components/ViewingAs.jsx` | Talks to your API; temporary "Viewing as" switch | Week 10 |
| `src/components/Pager.jsx` | Prev / Page 1 of 3 / Next | Week 10 |
| `src/context/AuthContext.jsx` | Remembers who is logged in | Week 11 |
| `src/pages/LoginPage.jsx`, `SignupPage.jsx` | Form layouts, no logic yet | Week 11 |
| `vercel.json` | Lets page addresses work after deploying | Week 13 |

## Your files (starters with TODOs)

| Owner | Week 8 | Week 9 | Week 10 | Week 11 |
| --- | --- | --- | --- | --- |
| F1 · Read | `PostCard`, `BuzzPage` | `PostPage` | `EditorPostsPage`, comments | `LoginPage` |
| F2 · Write | `PostForm`, `WritePage` | `context/DraftContext` | `WritePage` save and submit | `SignupPage` |
| F3 · Review | `StatusBadge`, `MyPostCard`, `MyPostsPage` | `EditorLayout`, `ReviewPage` | `ReviewPage`, `MyPostsPage` | `ProtectedRoute` |
| Together | `HomePage`, `Navbar` | `App.jsx` routes | `ViewingAs` in Navbar | `AuthProvider` in main.jsx |
