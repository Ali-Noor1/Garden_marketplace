import Modal from "./Modal";
import { useData } from "../context/DataContext";
export default function AuditLogModal({ onClose }) {
  const { audit } = useData();
  return (
    <Modal title="Audit log" onClose={onClose}>
      <div style={{ maxHeight: 320, overflow: "auto" }}>
        {audit.length ? audit.map((a, i) => <p key={i} className="muted"><b>{a.when}</b> · {a.who}<br />{a.what}</p>) : <p className="muted">No actions yet.</p>}
      </div>
      <button className="btn" onClick={onClose}>Close</button>
    </Modal>
  );
}
