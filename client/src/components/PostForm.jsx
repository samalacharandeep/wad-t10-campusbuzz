// F2 · Write · Week 8 · the writing form, with controlled inputs and a live word count.
// Use it:  <PostForm draft={draft} errors={errors} onChange={setDraft} onSave={...} onSubmit={...} />
// draft looks like { title, category, tags, body }  (tags is the text the user typed: "hackathon, events")

function countWords(text) {
  const trimmed = text.trim();
  return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
}

export default function PostForm(props) {
  const draft = props.draft;
  const errors = props.errors || {};

  // TODO: words from countWords(draft.body); readingTime = Math.max(1, Math.ceil(words / 200))
  const words = 0;
  const readingTime = 1;

  // One function for every field: copy the draft, change one field.
  function change(field, value) {
    props.onChange({ ...draft, [field]: value });
  }

  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <label className="form-label" htmlFor="title">Title *</label>
      <input id="title" className="form-control" placeholder="5 to 80 characters"
             value={draft.title} onChange={(event) => change("title", event.target.value)} />
      {errors.title && <div className="text-danger">{errors.title}</div>}

      {/* TODO: Category * (a <select>: Choose a category, Tech TECH, Clubs CLUBS, Placements PLACEMENTS, Campus life CAMPUS) */}
      {/* TODO: Tags (placeholder "up to 3, e.g. hackathon, events") */}
      {/* TODO: Body * (a big <textarea>) */}

      <p className="meta mt-2">{words} words · {readingTime} min read</p>
      <button type="button" className="btn btn-outline-secondary me-2" onClick={props.onSave}>Save draft</button>
      <button type="button" className="btn btn-cb" onClick={props.onSubmit}>Submit for review</button>
    </form>
  );
}
