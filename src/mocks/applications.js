const mkChecks = (n) => [
  { key: "id", title: "Photo ID and selfie", detail: "UK driving licence. Selfie vs ID side by side. Match score 94%", ai: true },
  { key: "addr", title: "Proof of address", detail: "Council tax bill, dated 3 Nov 2026. Name matches" },
  { key: "ins", title: "Insurance", detail: "Sample Insurer Ltd, PL-482913, £2m, expires 14 Sep 2027. Valid more than 30 days", ai: true },
  { key: "bank", title: "Bank details", detail: "Account holder matches ID. Sort code ends 17" },
  { key: "photo", title: "Profile photo", detail: "Face photo, one person" },
  { key: "opt", title: "Qualifications and DBS", detail: "None submitted (optional)", optional: true },
].map((c, i) => ({ ...c, state: i < n ? "approved" : "pending" }));

export const seedApps = [
  ["A1", "Dan K.", "SW11", "2 h", 5, "pending"], ["A2", "Priya M.", "SE15", "5 h", 6, "pending"],
  ["A3", "Marcus T.", "N16", "9 h", 4, "pending"], ["A4", "Olu A.", "SW4", "1 d", 6, "pending"],
  ["A5", "Hannah B.", "E8", "1 d", 3, "changes"], ["A6", "Sam R.", "W12", "2 d", 5, "pending"],
].map(([id, name, area, waiting, n, status]) => ({ id, name, area, waiting, status, checks: mkChecks(n), note: "" }));
