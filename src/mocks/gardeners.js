import { daysFromNow } from "../utils/date";

export const seedGardeners = [["Dan K.", "SW11", 4.9, 212, 90], ["Priya M.", "SE15", 4.8, 96, 28], ["Marcus T.", "N16", 4.7, 61, 6], ["Olu A.", "SW4", 4.6, 40, -2]]
  .map(([name, area, rating, jobs, d]) => ({ name, area, rating, jobs, expiry: daysFromNow(d), flag: false }));
