# Week 8 · Hello, React

**This week:** rebuild the magazine's screens in React as small, reusable components (still using the sample JSON).
**Topics:** components · JSX · props · useState · useEffect · forms · lists
**Pictures:** [what you build](screens/build.png) · [what you'll see](screens/see-it-1.png) (handbook pages 26–27)

> React is LEGO. Design a PostCard once and use it 18 times. Props are what's printed on each card; state is what a component remembers, like the search text.

---

## 1 · Together first

Open a **second** terminal:

```
cd client
npm install
npm run dev
```

Open http://localhost:5173. You see the Navbar and "What's buzzing on campus".

`App.jsx` shows one page at a time using a `page` state. Clicking the navbar changes it.

---

## 2 · Your part

Every file below is already there with `TODO` steps, and `App.jsx` already shows your page. Open the app, click your page in the navbar, and fill in the `TODO`s.

### F1 · Read → `PostCard.jsx` · `BuzzPage.jsx`

1. `PostCard` shows one post from its **props** (category, title, preview, tags, writer, reading time).
2. `BuzzPage` loads `/data/posts.json` in **useEffect** and keeps only published posts.
3. Keep the search text in **useState** and show matching cards.

```jsx
export default function PostCard(props) {
  const post = props.post;
  return (
    <div className="card">
      <span className="category">{post.category}</span>
      <h5>{post.title}</h5>
      <p className="meta">{post.readingTime} min read</p>
    </div>
  );
}

// in BuzzPage
const [searchText, setSearchText] = useState("");
<input value={searchText} onChange={(event) => setSearchText(event.target.value)} />
```

### F2 · Write → `PostForm.jsx` · `WritePage.jsx`

1. `PostForm` uses **controlled inputs** for title, category, tags and body.
2. Show the live word count and reading time **from state**: no DOM code.
3. `WritePage` shows the Week 2 errors under each field.

### F3 · Review → `StatusBadge.jsx` · `MyPostCard.jsx` · `MyPostsPage.jsx`

1. `StatusBadge` shows a status in its colour.
2. `MyPostCard` uses state to open and close the editor's note, and **contains** a `StatusBadge`.
3. `MyPostsPage` loads Rahul's posts in useEffect.

---

## 3 · Supplied for you

The Vite app, Bootstrap, a Navbar, and `posts.json`, `users.json`, `comments.json` and the category icons in `client/public/`.

---

## 4 · Done when

- [ ] The app runs at localhost:5173
- [ ] Search "hackathon" shows 3 cards
- [ ] The 230-word sample shows **"2 min read"**
- [ ] `StatusBadge` is used inside `MyPostCard`
- [ ] No "unique key" warning in the browser console (every list item has `key={…}`)

## Check your work

Open a terminal in the repo folder (the one with README.md) and run:

```
node tools/check.js 8
```

Start from: npm install in client/. Every ✓ is done. Every ✗ tells you what to fix. Run it again until all pass, then show your faculty.

## 5 · Viva

1. What is the difference between props and state? Point to one of each.
2. What happens, step by step, when you type one letter in the search box?

## 6 · Before you leave

- [ ] Commit and push, **including `client/package-lock.json`** · [ ] one line in `docs/milestones.md` · [ ] screenshot `w08-f1-search.png`

Finished early? Show "No posts match" for an empty search. Optional.

---

## The handbook pages for this week

![build](screens/build.png)

![see-it-1](screens/see-it-1.png)
