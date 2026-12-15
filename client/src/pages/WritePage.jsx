// F2 · Write · Week 8 · the Write page.
// Week 8:  keep the draft in useState and show the Week 2 errors under each field.
// Week 9:  take the draft from DraftContext instead, so it survives leaving the page.
// Week 10: Save draft sends POST the first time, then PUT; Submit sends PUT /api/posts/:id/submit.
import { useState } from "react";
import PostForm from "../components/PostForm.jsx";

const EMPTY = { title: "", category: "", tags: "", body: "" };

export default function WritePage() {
  const [draft, setDraft] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  function check(forSubmit) {
    const found = {};
    // TODO: title 5 to 80 characters -> found.title = "Title needs 5 to 80 characters"
    // TODO (submit only): category chosen, up to 3 tags, at least 100 words
    setErrors(found);
    return Object.keys(found).length === 0;
  }

  function save() {
    if (check(false)) setMessage("Draft saved");
  }

  function submit() {
    if (check(true)) setMessage("Sent for review");
  }

  return (
    <div>
      <h1>Write a post</h1>
      <PostForm draft={draft} errors={errors} onChange={setDraft} onSave={save} onSubmit={submit} />
      {message && <div className="alert alert-success mt-3">{message}</div>}
    </div>
  );
}
