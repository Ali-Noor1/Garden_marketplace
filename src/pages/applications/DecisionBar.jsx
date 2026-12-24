import { useState } from "react";
const REASONS = ["Blurry photo", "Name does not match", "Document expired", "Wrong document", "Other"];
export default function DecisionBar({ app, onNote, onDecide }) {
  const [reasons, setReasons] = useState([]);
  const required = app.checks.filter((c) => !c.optional);
  const allOk = required.every((c) => c.state === "approved");
  const anyRej = app.checks.some((c) => c.state === "rejected");
  const toggle = (r) => setReasons((x) => (x.includes(r) ? x.filter((y) => y !== r) : [...x, r]));
  return (
    <div className="card linen">
      <h3>Decision</h3>
      <p className="muted">Reasons</p>
      {REASONS.map((r) => <button key={r} className={`chip ${reasons.includes(r) ? "on" : ""}`} onClick={() => toggle(r)}>{r}</button>)}
      <textarea rows={3} placeholder="Note to the gardener (sent with a rejection or change request)" value={app.note} onChange={(e) => onNote(e.target.value)} />
      <div className="row" style={{ marginTop: 12 }}>
        <button className="btn p" disabled={!allOk} onClick={() => onDecide("approved", "Approved", "P34", reasons)}>Approve gardener</button>
        <button className="btn" disabled={!anyRej && !app.note} onClick={() => onDecide("changes", "Sent back with notes", "P33", reasons)}>Send back with notes</button>
        <button className="btn d" disabled={!app.note} onClick={() => onDecide("declined", "Declined", "decline", reasons)}>Decline</button>
      </div>
      {!allOk && <p className="muted">Approve is enabled once the 5 required checks are approved.</p>}
    </div>
  );
}
