// Built together in Week 8. Week 9: replace the buttons with <Link to="/buzz"> etc.
export default function Navbar(props) {
  const go = props.onNavigate;

  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark">
      <div className="container">
        <button className="navbar-brand btn btn-link" onClick={() => go("home")}>
          CampusBuzz
        </button>
        <div className="navbar-nav ms-auto">
          <button className="nav-link btn btn-link" onClick={() => go("home")}>Home</button>
          <button className="nav-link btn btn-link" onClick={() => go("buzz")}>Buzz</button>
          <button className="nav-link btn btn-link" onClick={() => go("write")}>Write</button>
          <button className="nav-link btn btn-link" onClick={() => go("my-posts")}>My posts</button>
        </div>
      </div>
    </nav>
  );
}
