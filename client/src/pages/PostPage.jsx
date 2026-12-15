// F1 · Read · Week 9 · one post at /posts/:slug, with its tags and comments.
// Week 9:  from /data/posts.json and /data/comments.json.
// Week 10: from your API, plus an Add comment box for logged-in users (not Guest).
import { useParams } from "react-router-dom"; // Week 9: npm install react-router-dom

export default function PostPage() {
  const { slug } = useParams();

  // TODO: load the posts, find the PUBLISHED one with this slug, and its comments
  // TODO: not found -> <p>Post not found</p>
  // Show the body as plain text: <div className="post-body">{post.body}</div>  (never dangerouslySetInnerHTML)
  return <h1>{slug}</h1>;
}
