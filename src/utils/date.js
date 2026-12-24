export const daysFromNow = (d) => new Date(Date.now() + d * 864e5);
export const fmt = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const daysLeft = (d) => Math.ceil((new Date(d) - Date.now()) / 864e5);
