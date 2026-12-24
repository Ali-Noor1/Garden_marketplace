import { NavLink } from "react-router-dom";
import { useData } from "../context/DataContext";
export const NAV = ["Applications", "Bookings", "Disputes", "Gardeners", "Customers", "Pricing guide", "Service areas", "Payouts", "Reviews", "Promo codes", "Metrics"];
export const slug = (n) => n.toLowerCase().replace(/ /g, "-");
export default function Sidebar() {
  const { apps } = useData();
  const pending = apps.filter((a) => a.status === "pending").length;
  return (
    <aside className="side">
      <h2>Garden Ops</h2>
      {NAV.map((n) => (
        <NavLink key={n} to={"/" + slug(n)} className={({ isActive }) => `nav ${isActive ? "on" : ""}`} style={{ textDecoration: "none" }}>
          {n}{n === "Applications" && pending ? ` (${pending})` : ""}
        </NavLink>
      ))}
    </aside>
  );
}
