// CampusBuzz · Week 8 starter.
// Until Week 9 there is no router: a simple "page" state decides which page shows.
// Week 9: replace this file with routes (the code is in weekly-tasks/week-09-routing-state/README.md).
import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import HomePage from "./pages/HomePage.jsx";
import BuzzPage from "./pages/BuzzPage.jsx";       // F1
import WritePage from "./pages/WritePage.jsx";     // F2
import MyPostsPage from "./pages/MyPostsPage.jsx"; // F3

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Navbar onNavigate={setPage} />
      <main className="container py-4">
        {page === "home" && <HomePage />}
        {page === "buzz" && <BuzzPage />}
        {page === "write" && <WritePage />}
        {page === "my-posts" && <MyPostsPage />}
      </main>
    </>
  );
}
