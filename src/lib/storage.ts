import { useEffect, useState } from "react";
import type { AppData } from "./types";

const KEY = "summer-tracker-data";

const defaultData: AppData = {
  runs: [],
  checklist: [],
  weeklyGoal: { miles: 15 },
};

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultData;
    const parsed = JSON.parse(raw);
    return { ...defaultData, ...parsed };
  } catch {
    return defaultData;
  }
}

function save(data: AppData) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

let listeners: Array<(d: AppData) => void> = [];
let state = load();

function setState(updater: (d: AppData) => AppData) {
  state = updater(state);
  save(state);
  listeners.forEach((l) => l(state));
}

export function useAppData() {
  const [data, setData] = useState(state);

  useEffect(() => {
    listeners.push(setData);
    return () => {
      listeners = listeners.filter((l) => l !== setData);
    };
  }, []);

  return { data, setData: setState };
}
