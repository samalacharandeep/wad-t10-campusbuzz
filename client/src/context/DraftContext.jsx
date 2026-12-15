// F2 · Write · Week 9 · one draft shared by every page.
// In main.jsx:  <DraftProvider><App /></DraftProvider>
// In any page:  const { draft, updateDraft, clearDraft } = useDraft();
import { createContext, useContext, useEffect, useState } from "react";

const DraftContext = createContext(null);

const EMPTY = { title: "", category: "", tags: "", body: "" };

export function DraftProvider(props) {
  // TODO: start from localStorage ("draft") instead of EMPTY
  const [draft, setDraft] = useState(EMPTY);

  useEffect(() => {
    // TODO: save the draft in localStorage whenever it changes
  }, [draft]);

  function updateDraft(newDraft) {
    // TODO: setDraft(newDraft)
  }

  function clearDraft() {
    setDraft(EMPTY);
  }

  // true when there is something worth keeping (the Navbar shows "Draft saved")
  const hasDraft = draft.title !== "" || draft.body !== "";

  return (
    <DraftContext.Provider value={{ draft, updateDraft, clearDraft, hasDraft }}>
      {props.children}
    </DraftContext.Provider>
  );
}

export function useDraft() {
  return useContext(DraftContext);
}
