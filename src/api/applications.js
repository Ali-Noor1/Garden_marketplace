import { api } from "./client";
export const getApplications = (status) => api(`/admin/applications?status=${status}`);
export const approveApplication = (id) => api(`/admin/applications/${id}/approve`, { method: "POST" });
export const sendBackApplication = (id, body) => api(`/admin/applications/${id}/send-back`, { method: "POST", body });
export const declineApplication = (id, body) => api(`/admin/applications/${id}/decline`, { method: "POST", body });
