import { createContext, useContext, useState } from "react";
const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [authed, setAuthed] = useState(false); // demo: replace with real login + token
  return <Ctx.Provider value={{ authed, login: () => setAuthed(true), logout: () => setAuthed(false) }}>{children}</Ctx.Provider>;
}
