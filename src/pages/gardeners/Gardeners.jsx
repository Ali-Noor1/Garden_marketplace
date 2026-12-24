import { useData } from "../../context/DataContext";
import { daysLeft, fmt } from "../../utils/date";
const level = (n) => (n < 0 ? ["err", "Expired, paused"] : n <= 7 ? ["err", "7 day alert"] : n <= 30 ? ["warn", "30 day alert"] : n <= 90 ? ["warn", "90 day alert"] : ["ok", "OK"]);
export default function Gardeners() {
  const { gardeners, setGardeners, log } = useData();
  const flip = (g, i) => {
    setGardeners((x) => x.map((y, j) => (j === i ? { ...y, flag: !y.flag } : y)));
    log(`${g.name}: flag ${g.flag ? "removed" : "added"}`);
  };
  return (
    <>
      <h1 style={{ marginBottom: 12 }}>Gardeners</h1>
      <div className="card">
        <h3 style={{ marginBottom: 8 }}>Insurance expiry tracker</h3>
        <table>
          <thead><tr><th>Name</th><th>Area</th><th>Rating</th><th>Jobs</th><th>Insurance expires</th><th>Status</th><th>Flag</th></tr></thead>
          <tbody>
            {gardeners.map((g, i) => {
              const n = daysLeft(g.expiry); const [t, l] = level(n);
              return (
                <tr key={g.name}>
                  <td><b>{g.name}</b></td><td>{g.area}</td><td>{g.rating}</td><td>{g.jobs}</td>
                  <td>{fmt(g.expiry)} ({n}d)</td><td><span className={`pill ${t}`}>{l}</span></td>
                  <td><button className={`btn s ${g.flag ? "d" : ""}`} onClick={() => flip(g, i)}>{g.flag ? "Flagged" : "Flag"}</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
