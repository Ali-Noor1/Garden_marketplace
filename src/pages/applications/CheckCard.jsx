import Pill from "../../components/Pill";
export default function CheckCard({ check: c, onSet }) {
  return (
    <div className="card">
      <div className="row sp">
        <b>{c.title} {c.ai && <span className="pill ai">AI</span>} {c.optional && <span className="muted">(optional)</span>}</b>
        <Pill s={c.state} />
      </div>
      <div className="ph" style={{ margin: "10px 0" }}>{c.key === "id" ? "ID photo | Selfie" : "document preview"}</div>
      <p className="muted">{c.detail}</p>
      <div className="row">
        <button className="btn p s" onClick={() => onSet(c.key, "approved")}>Approve</button>
        <button className="btn d s" onClick={() => onSet(c.key, "rejected")}>Reject</button>
      </div>
    </div>
  );
}
