// F1 · Read · Week 8 · the Buzz page.
// Week 8:  load /data/posts.json in useEffect, keep only PUBLISHED posts (18), search titles with useState.
// Week 10: load from your API instead (api.js), 8 per page with <Pager />, category and tag filters.
import { useEffect, useState } from "react";
import PostCard from "../components/PostCard.jsx";

export default function BuzzPage() {
  const [posts, setPosts] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    // TODO: fetch("/data/posts.json") -> response.json() -> keep status "PUBLISHED" -> setPosts(...)
  }, []);

  // TODO: keep only posts whose title includes searchText (ignore capitals)
  const shown = posts;

  return (
    <div>
      <h1>The Buzz</h1>
      <input
        className="form-control mb-3"
        placeholder="Search posts…"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
      />
      <p>{shown.length} posts found</p>
      <div className="row g-3">
        {shown.map((post) => (
          <div className="col-12 col-md-6 col-lg-3" key={post._id}>
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </div>
  );
}
