// Together · Week 8 · the home page (same content as web/index.html, now in React).
// Week 9: show "Continue your draft" when DraftContext has one.
export default function HomePage() {
  return (
    <div>
      <section className="p-4 mb-4 bg-white rounded-3">
        <h1>What's buzzing on campus</h1>
        <p>Posts by students, about tech, clubs, placements and campus life.</p>
      </section>
      <h2>Browse by category</h2>
      {/* TODO (together): four category tiles with the icons in /images/ */}
    </div>
  );
}
