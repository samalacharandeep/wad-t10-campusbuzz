// F3 · Review · Week 8 · my posts.
// Week 8:  load /data/posts.json in useEffect, keep Rahul's (authorId "u1"), newest first.
// Week 10: GET /api/my-posts with api.js instead, with an Edit link on drafts.
import { useEffect, useState } from "react";
import MyPostCard from "../components/MyPostCard.jsx";

export default function MyPostsPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // TODO: fetch("/data/posts.json") -> keep authorId === "u1" -> sort newest first -> setPosts(...)
  }, []);

  return (
    <div>
      <h1>My posts</h1>
      {/* TODO: filter buttons: All, Draft, In review, Published */}
      {posts.map((post) => (
        <MyPostCard key={post._id} post={post} />
      ))}
    </div>
  );
}
