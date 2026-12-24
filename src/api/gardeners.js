import { api } from "./client";
export const getGardeners = () => api("/admin/gardeners");
export const toggleFlag = (id) => api(`/admin/gardeners/${id}/flag`, { method: "POST" });
