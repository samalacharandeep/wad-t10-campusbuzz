# Week 9 · Pages, addresses and a saved draft

**This week:** each screen gets its own address, editor pages nest inside an editor layout, and one draft follows you around the app.
**Topics:** React Router · route parameters · nested routes · Context API
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 28–29)

> Context is the college's announcement system: one place speaks and every room hears. That's how the navbar and the Write page both know about your draft.

---

## 1 · Together first

```
cd client
npm install react-router-dom
```

Pull first, then write the routes in `App.jsx` together. The `page` state is no longer needed.

```jsx
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

function Layout() {
  return (
    <>
      <Navbar />
      <main className="container py-4"><Outlet /></main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="buzz" element={<BuzzPage />} />
          <Route path="posts/:slug" element={<PostPage />} />
          <Route path="write" element={<WritePage />} />
          <Route path="my-posts" element={<MyPostsPage />} />
          <Route path="editor" element={<EditorLayout />}>
            <Route path="review" element={<ReviewPage />} />
            <Route path="posts" element={<EditorPostsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

At the top of `App.jsx`, import each page (they are all in `src/pages/`). In `Navbar.jsx`, change the buttons to `<Link to="/buzz">` etc. Remove `onNavigate`: the router does that job now.

---

## 2 · Your part

### F1 · Read → `PostPage.jsx`

1. Route `/posts/:slug`: read the slug with `useParams()`.
2. Show the post, its tags and its comments (from `comments.json`), or "Post not found". Show the body as plain text: `<div className="post-body">{post.body}</div>`.
3. Each `PostCard` links to its post page.

### F2 · Write → `context/DraftContext.jsx`

1. Create `DraftContext` with the `draft`, `updateDraft` and `clearDraft`.
2. Wrap the app in `<DraftProvider>` (in `main.jsx`); save the draft in localStorage.
3. The Navbar shows "Draft saved" when there is one; leaving Write and coming back keeps your text.

### F3 · Review → `EditorLayout.jsx` · `ReviewPage.jsx`

1. `/editor` uses `EditorLayout`: a sidebar and an `<Outlet />`.
2. Nested route `/editor/review`: the 3 posts in review from the sample data, oldest first, with **Publish** and **Send back** buttons (not connected yet).
3. Leave `/editor/posts` as a placeholder for F1 (Week 10).

---

## 3 · Supplied for you

Nothing new.

---

## 4 · Done when

Sample JSON data, no saved draft.

- [ ] `/posts/hackathon-winners-meet-team-nullpointer` shows 3 comments, even after a refresh
- [ ] `/posts/no-such-post` shows "Post not found"
- [ ] Type a title, open Buzz, come back: the title is still there and the navbar says "Draft saved"
- [ ] `/editor/review` shows the sidebar and 3 posts

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 9
```

Start from: npm install in client/. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is a route parameter, and where do you read it?
2. Why is the draft in Context instead of passed down as props?

## 6 · Before you leave

- [ ] Commit and push · [ ] one line in `docs/milestones.md` · [ ] screenshot `w09-f3-review.png`

Finished early? Highlight the current page in the navbar with `NavLink`. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
