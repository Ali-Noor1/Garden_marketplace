import { useData } from "../context/DataContext";
export default function Toast() {
  const { msg } = useData();
  return msg ? <div className="toast">{msg}</div> : null;
}
