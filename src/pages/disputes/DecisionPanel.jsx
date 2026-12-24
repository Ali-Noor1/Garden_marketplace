import { useState } from "react";
export default function DecisionPanel({ dispute: d, onDecide, onMessage }) {
  const [notes, setNotes] = useState("");
  const [part, setPart] = useState(false);
  const [amt, setAmt] = useState("");
  const off = notes.length < 5 || d.status === "Resolved";
  return (
    <div className="card linen">
      <div className="row sp"><h3>Decision</h3><b>Payment held £{d.held}.00</b></div>
      <textarea rows={3} style={{ margin: "10px 0" }} placeholder="Internal notes and reason (required, kept in the audit log)" value={notes} onChange={(e) => setNotes(e.target.value)} />
      {part && <input style={{ maxWidth: 200, marginBottom: 10 }} placeholder="Refund amount (£)" value={amt} onChange={(e) => setAmt(e.target.value)} />}
      <div className="row">
        <button className="btn p" disabled={off} onClick={() => onDecide("Released to gardener", "", notes)}>Release to gardener</button>
        <button className="btn" disabled={off} onClick={() => onDecide("Refunded in full", "", notes)}>Refund in full</button>
        <button className="btn" disabled={off} onClick={() => (part && amt ? onDecide("Partial refund", amt, notes) : setPart(true))}>Partial refund</button>
        <button className="btn" onClick={onMessage}>Message both</button>
      </div>
    </div>
  );
}
