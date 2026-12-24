import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Login from "./pages/Login";
import ApplicationsList from "./pages/applications/ApplicationsList";
import ApplicationDetail from "./pages/applications/ApplicationDetail";
import Bookings from "./pages/bookings/Bookings";
import DisputeCase from "./pages/disputes/DisputeCase";
import Gardeners from "./pages/gardeners/Gardeners";
import ComingSoon from "./pages/common/ComingSoon";
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<AdminLayout />}>
        <Route index element={<Navigate to="/applications" replace />} />
        <Route path="/applications" element={<ApplicationsList />} />
        <Route path="/applications/:id" element={<ApplicationDetail />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/disputes" element={<DisputeCase />} />
        <Route path="/gardeners" element={<Gardeners />} />
        <Route path="/:section" element={<ComingSoon />} />
      </Route>
    </Routes>
  );
}
