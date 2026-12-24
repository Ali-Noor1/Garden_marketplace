import { useParams } from "react-router-dom";
export default function ComingSoon() {
  const { section } = useParams();
  return (
    <>
      <h1 style={{ textTransform: "capitalize" }}>{section?.replace(/-/g, " ")}</h1>
      <div className="card"><p>Not built yet. Build it next with the same table and dialog components.</p></div>
    </>
  );
}
