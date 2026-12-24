import { useMemo, useState } from "react";
import { useData } from "../../context/DataContext";
import Pill from "../../components/Pill";
import ReasonDialog from "../../components/ReasonDialog";
const ACTIONS = ["Reassign gardener", "Refund or adjust", "Message both", "Cancel booking"];
export default function Bookings() {
  const { bookings, setBookings, log, toast } = useData();
  const [q, setQ] = useState("");
  const [f, setF] = useState("All");
  const [dlg, setDlg] = useState(null);
  const rows = useMemo(() => bookings.filter((b) =>
    (f === "All" || (f === "Today" ? b.date.startsWith("Thu") : b.status === f)) &&
    [b.id, b.home, b.gard, b.pc].join(" ").toLowerCase().includes(q.toLowerCase())), [bookings, q, f]);
  const confirm = (reason, amt) => {
    const { type, b } = dlg;
    if (type === "Cancel booking") setBookings((x) => x.map((y) => (y.id === b.id ? { ...y, status: "Cancelled" } : y)));
    log(`${type} on ${b.id}${amt ? " (" + amt + ")" : ""}. Reason: ${reason}`);
    toast(`${type}: done and logged`);
    setDlg(null);
  };
  return (
    <>
      <h1 style={{ marginBottom: 12 }}>Bookings</h1>
      <div className="row" style={{ marginBottom: 12 }}>
        <input style={{ maxWidth: 300 }} placeholder="Search name, postcode, ID" value={q} onChange={(e) => setQ(e.target.value)} />
        {["All", "Today", "Awaiting", "Disputed"].map((x) => <button key={x} className={`chip ${f === x ? "on" : ""}`} onClick={() => setF(x)}>{x}</button>)}
      </div>
      <div className="card">
        <table>
          <thead><tr><th>ID</th><th>Homeowner</th><th>Gardener</th><th>Date</th><th>Status</th><th>Amount</th><th>Actions</th></tr></thead>
          <tbody>
            {rows.map((b) => (
              <tr key={b.id}>
                <td><b>{b.id}</b> {b.recurring && <span className="pill sage">REC</span>}</td>
                <td>{b.home}</td><td>{b.gard}</td><td>{b.date}</td><td><Pill s={b.status} /></td><td>£{b.amount}</td>
                <td className="row">{ACTIONS.map((t) => <button key={t} className={`btn s ${t.startsWith("Cancel") ? "d" : ""}`} onClick={() => setDlg({ type: t, b })}>{t.split(" ")[0]}</button>)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {dlg && <ReasonDialog title={`${dlg.type}: ${dlg.b.id}`} extra={dlg.type === "Refund or adjust" ? "Amount (£)" : dlg.type === "Reassign gardener" ? "New gardener" : null} onCancel={() => setDlg(null)} onConfirm={confirm} />}
    </>
  );
}
