import type { Run } from "./types";

export function startOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day + 6) % 7; // week starts Monday
  d.setDate(d.getDate() - diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

export function milesThisWeek(runs: Run[]): number {
  const start = startOfWeek(new Date());
  return runs
    .filter((r) => new Date(r.date) >= start)
    .reduce((sum, r) => sum + r.distanceMiles, 0);
}

export function currentStreak(runs: Run[]): number {
  if (runs.length === 0) return 0;
  const dates = new Set(runs.map((r) => r.date));
  let streak = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  // allow today to be "not yet run" without breaking streak from yesterday
  const todayStr = cursor.toISOString().slice(0, 10);
  if (!dates.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
  }

  while (true) {
    const str = cursor.toISOString().slice(0, 10);
    if (dates.has(str)) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function paceMinPerMile(run: Run): number {
  if (run.distanceMiles === 0) return 0;
  return run.durationMinutes / run.distanceMiles;
}
