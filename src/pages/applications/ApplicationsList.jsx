import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useData } from "../../context/DataContext";
const TABS = [["pending", "Pending"], ["changes", "Needs changes"], ["approved", "Approved"], ["declined", "Declined"]];
export default function ApplicationsList() {
  const { apps } = useData();
  const nav = useNavigate();
  const [tab, setTab] = useState("pending");
  const rows = apps.filter((a) => a.status === tab);
  return (
    <>
      <h1 style={{ marginBottom: 12 }}>Applications</h1>
      <div className="row" style={{ marginBottom: 12 }}>
        {TABS.map(([k, l]) => <button key={k} className={`chip ${tab === k ? "on" : ""}`} onClick={() => setTab(k)}>{l} {apps.filter((a) => a.status === k).length}</button>)}
      </div>
      <div className="card">
        <table>
          <thead><tr><th>Name</th><th>Area</th><th>Waiting</th><th>Checks</th></tr></thead>
          <tbody>
            {rows.map((a) => (
              <tr className="click" key={a.id} onClick={() => nav(`/applications/${a.id}`)}>
                <td><b>{a.name}</b></td><td>{a.area}</td><td>{a.waiting}</td><td>{a.checks.filter((c) => c.state === "approved").length} of 6</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={4} className="muted">Nothing here.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
