import { api } from "./client";
export const getDispute = (id) => api(`/admin/disputes/${id}`);
export const decideDispute = (id, body) => api(`/admin/disputes/${id}/decision`, { method: "POST", body });
