import { useAppData } from "../lib/storage";
import { SUBJECTS } from "../lib/types";
import { currentStreak, milesThisWeek } from "../lib/runStats";

export function DashboardPage() {
  const { data } = useAppData();
  const streak = currentStreak(data.runs);
  const weekMiles = milesThisWeek(data.runs);

  return (
    <div className="page">
      <h2>Summer Overview</h2>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-value">{streak}</div>
          <div className="stat-label">run streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{weekMiles.toFixed(1)}</div>
          <div className="stat-label">mi this week</div>
        </div>
      </div>

      <div className="card">
        <h3>Study progress</h3>
        <ul className="list">
          {SUBJECTS.map((s) => {
            const items = data.checklist.filter((i) => i.subject === s.id);
            const done = items.filter((i) => i.done).length;
            const pct = items.length ? Math.round((done / items.length) * 100) : 0;
            return (
              <li key={s.id} className="list-item">
                <div style={{ width: "100%" }}>
                  <strong style={{ color: s.color }}>{s.label}</strong>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%`, background: s.color }}
                    />
                  </div>
                  <div className="muted">{done}/{items.length} tasks</div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
