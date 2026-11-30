import { useState } from "react";
import SalePage from "./pages/SalePage";
import HistoryPage from "./pages/HistoryPage";
import "./App.css";

export default function App() {
  const [view, setView] = useState("sale");

  return (
    <div>
      <header>
        <h1>POS</h1>
        <div className="tabs">
          <button className={view === "sale" ? "on" : ""} onClick={() => setView("sale")}>
            Sale
          </button>
          <button className={view === "history" ? "on" : ""} onClick={() => setView("history")}>
            History
          </button>
        </div>
      </header>
      {view === "sale" ? <SalePage /> : <HistoryPage />}
    </div>
  );
}