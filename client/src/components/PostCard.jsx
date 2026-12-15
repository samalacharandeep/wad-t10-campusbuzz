// F1 · Read · Week 8 · one post card. Everything it shows comes from props.
// Use it:  <PostCard post={post} />
// Week 9: wrap the title in <Link to={"/posts/" + post.slug}>.
// Week 10: make each tag clickable (it filters the Buzz page by that tag).
export default function PostCard(props) {
  const post = props.post;

  return (
    <div className="card h-100 p-3">
      <span className="category">{post.category}</span>
      <h5>{post.title}</h5>
      <p>{post.excerpt}</p>
      {/* TODO: the tags, each as <span className="tag">#{tag}</span> */}
      <p className="meta">{post.readingTime} min read</p>
      {/* TODO: writer's first name and the date, e.g. "Divya · 5 Dec · 1 min read" */}
    </div>
  );
}
