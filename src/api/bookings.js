import { api } from "./client";
export const getBookings = (q = "") => api(`/admin/bookings?q=${encodeURIComponent(q)}`);
export const bookingAction = (id, action, body) => api(`/admin/bookings/${id}/${action}`, { method: "POST", body });
