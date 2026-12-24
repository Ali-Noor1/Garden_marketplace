export const seedBookings = [
  ["B-1042", "Sarah M.", "Dan K.", "Thu 26 Nov", "Disputed", 90, "SW11"], ["B-1041", "James R.", "Priya M.", "Thu 26 Nov", "Paid", 64, "SW18"],
  ["B-1040", "Amara O.", "Dan K.", "Wed 25 Nov", "Awaiting", 130, "SW12"], ["B-1039", "Tom B.", "Marcus T.", "Wed 25 Nov", "Confirmed", 75, "N16"],
  ["B-1038", "Priya N.", "Olu A.", "Tue 24 Nov", "Paid", 45, "SW4"],
].map(([id, home, gard, date, status, amount, pc]) => ({ id, home, gard, date, status, amount, pc, recurring: id === "B-1039" }));
