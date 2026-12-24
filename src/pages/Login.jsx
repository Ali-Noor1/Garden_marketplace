import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Login() {
  const { authed, login } = useAuth();
  const nav = useNavigate();
  if (authed) return <Navigate to="/applications" replace />;
  return (
    <div style={{ display: "grid", placeItems: "center", minHeight: "100vh" }}>
      <div className="card" style={{ width: 340 }}>
        <h1>Garden Ops</h1>
        <p className="muted">Admin sign in (demo: any values)</p>
        <input placeholder="Email" style={{ margin: "8px 0" }} />
        <input type="password" placeholder="Password" />
        <button className="btn p" style={{ width: "100%", marginTop: 12 }} onClick={() => { login(); nav("/applications"); }}>Sign in</button>
      </div>
    </div>
  );
}
