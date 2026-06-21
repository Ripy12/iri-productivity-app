import { useState } from "react";
import "./App.css";
import { DashboardPage } from "./pages/DashboardPage";
import { RunningPage } from "./pages/RunningPage";
import { SubjectPage } from "./pages/SubjectPage";

type Tab = "dashboard" | "running" | "dartmouth" | "calc-bc" | "physics-1";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "dashboard", label: "Home", icon: "🏠" },
  { id: "running", label: "Run", icon: "🏃" },
  { id: "dartmouth", label: "Dartmouth", icon: "🎓" },
  { id: "calc-bc", label: "Calc BC", icon: "📐" },
  { id: "physics-1", label: "Physics", icon: "⚛️" },
];

function App() {
  const [tab, setTab] = useState<Tab>("dashboard");

  return (
    <div className="app-shell">
      <main className="app-main">
        {tab === "dashboard" && <DashboardPage />}
        {tab === "running" && <RunningPage />}
        {tab === "dartmouth" && <SubjectPage subject="dartmouth" />}
        {tab === "calc-bc" && <SubjectPage subject="calc-bc" />}
        {tab === "physics-1" && <SubjectPage subject="physics-1" />}
      </main>
      <nav className="bottom-nav">
        {TABS.map((t) => (
          <button
            key={t.id}
            className={`nav-btn ${tab === t.id ? "active" : ""}`}
            onClick={() => setTab(t.id)}
          >
            <span className="nav-icon">{t.icon}</span>
            <span className="nav-label">{t.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}

export default App;
