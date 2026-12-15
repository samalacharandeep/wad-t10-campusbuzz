// F3 · Review · Week 8 · a status in its colour: Draft grey, In review amber, Published green.
// Use it:  <StatusBadge status="IN_REVIEW" />
const LOOK = {
  DRAFT: { label: "Draft", className: "bg-secondary" },
  IN_REVIEW: { label: "In review", className: "bg-warning text-dark" },
  PUBLISHED: { label: "Published", className: "bg-success" }
};

export default function StatusBadge(props) {
  const look = LOOK[props.status];
  // TODO: if look is undefined (an unknown status), show the status text in a light badge
  return <span className={"badge " + look.className}>{look.label}</span>;
}
