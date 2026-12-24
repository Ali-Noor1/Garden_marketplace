import { api } from "./client";
export const getAudit = () => api("/admin/audit");
export const postAudit = (entry) => api("/admin/audit", { method: "POST", body: entry });
