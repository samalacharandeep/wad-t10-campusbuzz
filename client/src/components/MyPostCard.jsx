// F3 · Review · Week 8 · one of my posts. State remembers whether the editor's note is open.
// Use it:  <MyPostCard post={post} />
import { useState } from "react";
import StatusBadge from "./StatusBadge.jsx";

export default function MyPostCard(props) {
  const post = props.post;
  const [open, setOpen] = useState(false);

  return (
    <div className="card p-3 mb-3">
      <div className="d-flex justify-content-between">
        <div>
          <strong>{post.title}</strong>
          <div className="meta">{post.category} · {post.words} words</div>
        </div>
        <StatusBadge status={post.status} />
      </div>
      {post.reviewNote && (
        <button className="btn btn-link p-0 text-start" onClick={() => setOpen(!open)}>
          {open ? "Hide note" : "View note"}
        </button>
      )}
      {/* TODO: when open, show "Editor: " + post.reviewNote in a light box */}
    </div>
  );
}
