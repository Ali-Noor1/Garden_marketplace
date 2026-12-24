import { useState } from "react";
import Modal from "./Modal";
export default function ReasonDialog({ title, onCancel, onConfirm, extra }) {
  const [reason, setReason] = useState("");
  const [amt, setAmt] = useState("");
  return (
    <Modal title={title} onClose={onCancel}>
      {extra && <input placeholder={extra} value={amt} onChange={(e) => setAmt(e.target.value)} style={{ marginBottom: 8 }} />}
      <textarea rows={3} placeholder="Reason (required, kept in the audit log)" value={reason} onChange={(e) => setReason(e.target.value)} />
      <div className="row" style={{ marginTop: 12, justifyContent: "flex-end" }}>
        <button className="btn" onClick={onCancel}>Cancel</button>
        <button className="btn p" disabled={reason.trim().length < 5 || (extra && !amt)} onClick={() => onConfirm(reason.trim(), amt)}>Confirm</button>
      </div>
    </Modal>
  );
}
