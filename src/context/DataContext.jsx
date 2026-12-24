import { createContext, useContext, useState } from "react";
import { seedApps } from "../mocks/applications";
import { seedBookings } from "../mocks/bookings";
import { seedDisputes } from "../mocks/disputes";
import { seedGardeners } from "../mocks/gardeners";
const Ctx = createContext(null);
export const useData = () => useContext(Ctx);
export function DataProvider({ children }) {
  const [apps, setApps] = useState(seedApps);
  const [bookings, setBookings] = useState(seedBookings);
  const [disputes, setDisputes] = useState(seedDisputes);
  const [gardeners, setGardeners] = useState(seedGardeners);
  const [audit, setAudit] = useState([]);
  const [msg, setMsg] = useState("");
  const log = (what) => setAudit((a) => [{ who: "ops@gardenmarketplace", when: new Date().toLocaleString("en-GB"), what }, ...a]);
  const toast = (t) => { setMsg(t); setTimeout(() => setMsg(""), 3000); };
  return <Ctx.Provider value={{ apps, setApps, bookings, setBookings, disputes, setDisputes, gardeners, setGardeners, audit, log, msg, toast }}>{children}</Ctx.Provider>;
}
