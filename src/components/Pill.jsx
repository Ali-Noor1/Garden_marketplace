const tone = { Paid: "ok", ok: "ok", Confirmed: "sage", Awaiting: "warn", warn: "warn", Disputed: "err", pending: "warn", changes: "err", approved: "ok", declined: "err", rejected: "err" };
export default function Pill({ s, children }) {
  return <span className={`pill ${tone[s] || ""}`}>{children ?? s}</span>;
}
