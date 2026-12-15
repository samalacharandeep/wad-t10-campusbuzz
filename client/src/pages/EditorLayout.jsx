// F3 · Review · Week 9 · the editor's frame: a sidebar and an <Outlet /> for the page inside.
import { Link, Outlet } from "react-router-dom";

export default function EditorLayout() {
  return (
    <div className="row">
      <aside className="col-md-3 col-lg-2">
        <h2 className="h6">Editor</h2>
        <nav className="nav flex-column">
          <Link className="nav-link" to="/editor/review">Review</Link>
          <Link className="nav-link" to="/editor/posts">Posts</Link>
        </nav>
      </aside>
      <section className="col-md-9 col-lg-10">
        <Outlet />
      </section>
    </div>
  );
}
