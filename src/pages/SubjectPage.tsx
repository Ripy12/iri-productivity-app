import { useState } from "react";
import { useAppData } from "../lib/storage";
import type { ChecklistItem, SubjectId } from "../lib/types";
import { SUBJECTS } from "../lib/types";

export function SubjectPage({ subject }: { subject: SubjectId }) {
  const { data, setData } = useAppData();
  const [title, setTitle] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");

  const info = SUBJECTS.find((s) => s.id === subject)!;
  const items = data.checklist.filter((i) => i.subject === subject);
  const done = items.filter((i) => i.done).length;

  function addItem() {
    if (!title.trim()) return;
    const item: ChecklistItem = {
      id: crypto.randomUUID(),
      subject,
      title: title.trim(),
      done: false,
      scheduledDate: scheduledDate || undefined,
    };
    setData((prev) => ({ ...prev, checklist: [...prev.checklist, item] }));
    setTitle("");
    setScheduledDate("");
  }

  function toggle(id: string) {
    setData((prev) => ({
      ...prev,
      checklist: prev.checklist.map((i) =>
        i.id === id ? { ...i, done: !i.done } : i
      ),
    }));
  }

  function remove(id: string) {
    setData((prev) => ({
      ...prev,
      checklist: prev.checklist.filter((i) => i.id !== id),
    }));
  }

  const scheduled = items
    .filter((i) => i.scheduledDate)
    .sort((a, b) => (a.scheduledDate! < b.scheduledDate! ? -1 : 1));

  const unscheduled = items.filter((i) => !i.scheduledDate);

  // group scheduled items by date for a simple calendar/agenda view
  const byDate = new Map<string, ChecklistItem[]>();
  for (const i of scheduled) {
    const arr = byDate.get(i.scheduledDate!) ?? [];
    arr.push(i);
    byDate.set(i.scheduledDate!, arr);
  }

  return (
    <div className="page">
      <h2 style={{ color: info.color }}>{info.label}</h2>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-value">{done}/{items.length}</div>
          <div className="stat-label">tasks done</div>
        </div>
      </div>

      <div className="card">
        <h3>Add a task</h3>
        <label>
          Task
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Finish problem set 3"
          />
        </label>
        <label>
          Schedule date (optional)
          <input
            type="date"
            value={scheduledDate}
            onChange={(e) => setScheduledDate(e.target.value)}
          />
        </label>
        <button onClick={addItem}>Add task</button>
      </div>

      <div className="card">
        <h3>Calendar</h3>
        {byDate.size === 0 && <p className="muted">No scheduled tasks yet.</p>}
        <ul className="list">
          {[...byDate.entries()].map(([d, tasks]) => (
            <li key={d} className="list-item" style={{ alignItems: "flex-start" }}>
              <div>
                <strong>{d}</strong>
                <ul className="sublist">
                  {tasks.map((t) => (
                    <li key={t.id}>
                      <label className="checkbox-row">
                        <input
                          type="checkbox"
                          checked={t.done}
                          onChange={() => toggle(t.id)}
                        />
                        <span className={t.done ? "done" : ""}>{t.title}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="card">
        <h3>Checklist</h3>
        {unscheduled.length === 0 && (
          <p className="muted">No unscheduled tasks.</p>
        )}
        <ul className="list">
          {unscheduled.map((i) => (
            <li key={i.id} className="list-item">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={i.done}
                  onChange={() => toggle(i.id)}
                />
                <span className={i.done ? "done" : ""}>{i.title}</span>
              </label>
              <button className="link-btn" onClick={() => remove(i.id)}>
                delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
