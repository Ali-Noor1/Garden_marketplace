import { useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Toast from "../components/Toast";
import AuditLogModal from "../components/AuditLogModal";
import { useAuth } from "../context/AuthContext";
import { useData } from "../context/DataContext";
export default function AdminLayout() {
  const { authed, logout } = useAuth();
  const { audit } = useData();
  const [showLog, setShowLog] = useState(false);
  if (!authed) return <Navigate to="/login" replace />;
  return (
    <div className="app">
      <Sidebar />
      <main className="main">
        <div className="row" style={{ justifyContent: "flex-end", marginBottom: 8 }}>
          <button className="btn s" onClick={() => setShowLog(true)}>Audit log ({audit.length})</button>
          <button className="btn s" onClick={logout}>Sign out</button>
        </div>
        <Outlet />
      </main>
      {showLog && <AuditLogModal onClose={() => setShowLog(false)} />}
      <Toast />
    </div>
  );
}
