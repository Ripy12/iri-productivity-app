export type SubjectId = "dartmouth" | "calc-bc" | "physics-1";

export interface Run {
  id: string;
  date: string; // YYYY-MM-DD
  distanceMiles: number;
  durationMinutes: number;
  notes?: string;
}

export interface ChecklistItem {
  id: string;
  subject: SubjectId;
  title: string;
  done: boolean;
  scheduledDate?: string; // YYYY-MM-DD, optional calendar slot
}

export interface WeeklyGoal {
  miles: number;
}

export interface AppData {
  runs: Run[];
  checklist: ChecklistItem[];
  weeklyGoal: WeeklyGoal;
}

export const SUBJECTS: { id: SubjectId; label: string; color: string }[] = [
  { id: "dartmouth", label: "Dartmouth Pre-College", color: "#5b8def" },
  { id: "calc-bc", label: "AP Calc BC", color: "#e2725b" },
  { id: "physics-1", label: "AP Physics 1", color: "#4caf6d" },
];
