import { useData } from "../../context/DataContext";
import Pill from "../../components/Pill";
import DecisionPanel from "./DecisionPanel";
const STEPS = ["Reported", "Replied", "Reviewing", "Decision"];
export default function DisputeCase() {
  const { disputes, setDisputes, setBookings, log, toast } = useData();
  const d = disputes[0];
  const decide = (label, amt, notes) => {
    setDisputes((x) => x.map((y) => (y.id === d.id ? { ...y, status: "Resolved", step: 3 } : y)));
    setBookings((x) => x.map((b) => (b.id === d.booking ? { ...b, status: "Paid" } : b)));
    log(`Case #${d.id}: ${label}${amt ? " £" + amt : ""}. Notes: ${notes}`);
    toast(`${label}. Push and email sent to both sides.`);
  };
  const message = () => { log(`Case #${d.id}: message sent to both`); toast("Message sent to both"); };
  return (
    <>
      <div className="row sp"><h1>Case #{d.id}</h1><div><Pill s={d.status === "Resolved" ? "ok" : "warn"}>{d.status}</Pill> <span className="muted">Reply target 24 hours</span></div></div>
      <div className="tl" style={{ margin: "12px 0" }}>{STEPS.map((s, i) => <span key={s} className={i <= d.step ? "on" : ""}>{s}</span>)}</div>
      <div className="grid">
        <div className="card"><b>Homeowner report</b><p>{d.report}</p></div>
        <div className="card"><b>Gardener response</b><p>{d.reply}</p></div>
        <div className="card"><b>Before and after</b><div className="row">{["Before", "After", "Homeowner photo"].map((t) => <div className="ph" key={t} style={{ flex: 1 }}>{t}</div>)}</div></div>
        <div className="card"><b>Chat excerpt</b>{d.chat.map((c, i) => <p key={i} className="muted">{c}</p>)}</div>
      </div>
      <DecisionPanel dispute={d} onDecide={decide} onMessage={message} />
    </>
  );
}
