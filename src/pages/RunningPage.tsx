import { useState } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useAppData } from "../lib/storage";
import type { Run } from "../lib/types";
import { currentStreak, milesThisWeek, paceMinPerMile } from "../lib/runStats";

function formatPace(min: number) {
  if (!isFinite(min) || min === 0) return "-";
  const m = Math.floor(min);
  const s = Math.round((min - m) * 60);
  return `${m}:${s.toString().padStart(2, "0")}/mi`;
}

export function RunningPage() {
  const { data, setData } = useAppData();
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [distance, setDistance] = useState("");
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");

  const runs = [...data.runs].sort((a, b) => a.date.localeCompare(b.date));

  function addRun() {
    const d = parseFloat(distance);
    const t = parseFloat(duration);
    if (!date || !d || !t) return;
    const run: Run = {
      id: crypto.randomUUID(),
      date,
      distanceMiles: d,
      durationMinutes: t,
      notes: notes || undefined,
    };
    setData((prev) => ({ ...prev, runs: [...prev.runs, run] }));
    setDistance("");
    setDuration("");
    setNotes("");
  }

  function deleteRun(id: string) {
    setData((prev) => ({ ...prev, runs: prev.runs.filter((r) => r.id !== id) }));
  }

  function updateGoal(miles: number) {
    setData((prev) => ({ ...prev, weeklyGoal: { miles } }));
  }

  const weekMiles = milesThisWeek(data.runs);
  const goal = data.weeklyGoal.miles;
  const pct = Math.min(100, Math.round((weekMiles / goal) * 100));
  const streak = currentStreak(data.runs);

  const chartData = runs.map((r) => ({
    date: r.date.slice(5),
    distance: r.distanceMiles,
    pace: Math.round(paceMinPerMile(r) * 100) / 100,
  }));

  return (
    <div className="page">
      <h2>Running</h2>

      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-value">{streak}</div>
          <div className="stat-label">day streak</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{weekMiles.toFixed(1)}</div>
          <div className="stat-label">mi this week</div>
        </div>
      </div>

      <div className="card">
        <label>
          Weekly goal (miles)
          <input
            type="number"
            value={goal}
            onChange={(e) => updateGoal(parseFloat(e.target.value) || 0)}
          />
        </label>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="progress-text">{pct}% of {goal} mi</div>
      </div>

      <div className="card">
        <h3>Log a run</h3>
        <label>
          Date
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
        <label>
          Distance (miles)
          <input
            type="number"
            step="0.1"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
            placeholder="3.1"
          />
        </label>
        <label>
          Duration (minutes)
          <input
            type="number"
            step="1"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="28"
          />
        </label>
        <label>
          Notes
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="optional"
          />
        </label>
        <button onClick={addRun}>Add run</button>
      </div>

      {runs.length > 0 && (
        <>
          <div className="card">
            <h3>Distance over time</h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="distance" fill="#5b8def" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card">
            <h3>Pace over time (min/mi)</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} domain={["auto", "auto"]} />
                <Tooltip />
                <Line type="monotone" dataKey="pace" stroke="#e2725b" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}

      <div className="card">
        <h3>History</h3>
        {runs.length === 0 && <p className="muted">No runs logged yet.</p>}
        <ul className="list">
          {[...runs].reverse().map((r) => (
            <li key={r.id} className="list-item">
              <div>
                <strong>{r.date}</strong> — {r.distanceMiles} mi in {r.durationMinutes} min
                <div className="muted">{formatPace(paceMinPerMile(r))}</div>
                {r.notes && <div className="muted">{r.notes}</div>}
              </div>
              <button className="link-btn" onClick={() => deleteRun(r.id)}>
                delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
