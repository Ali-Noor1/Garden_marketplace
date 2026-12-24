import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../../context/DataContext";
import Pill from "../../components/Pill";
import CheckCard from "./CheckCard";
import DecisionBar from "./DecisionBar";
export default function ApplicationDetail() {
  const { id } = useParams();
  const nav = useNavigate();
  const { apps, setApps, log, toast } = useData();
  const app = apps.find((x) => x.id === id);
  if (!app) return <p>Application not found. <Link to="/applications">Back</Link></p>;
  const patch = (fn) => setApps((as) => as.map((x) => (x.id === id ? fn(x) : x)));
  const setCheck = (key, state) => {
    patch((x) => ({ ...x, checks: x.checks.map((c) => (c.key === key ? { ...c, state } : c)) }));
    log(`${app.name}: ${key} ${state}`);
  };
  const decide = (status, msg, push, reasons) => {
    patch((x) => ({ ...x, status }));
    log(`${app.name}: ${msg}${reasons.length ? " [" + reasons.join(", ") + "]" : ""}`);
    toast(`${msg}. Push ${push} sent.`);
    nav("/applications");
  };
  return (
    <>
      <Link to="/applications" className="btn s" style={{ textDecoration: "none" }}>← Applications</Link>
      <div className="row sp" style={{ margin: "12px 0" }}>
        <h1>{app.name} <span className="muted">{app.area} · submitted {app.waiting} ago</span></h1>
        <Pill s={app.status} />
      </div>
      <div className="grid">{app.checks.map((c) => <CheckCard key={c.key} check={c} onSet={setCheck} />)}</div>
      <DecisionBar app={app} onNote={(note) => patch((x) => ({ ...x, note }))} onDecide={decide} />
    </>
  );
}
