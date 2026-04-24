import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import ChatPanel from "./components/ChatPanel";
import HistoryPanel from "./components/HistoryPanel";
import ModeToggle from "./components/ModeToggle";
import StructuredForm from "./components/StructuredForm";
import SummaryPanel from "./components/SummaryPanel";
import { fetchHistory, fetchSummary } from "./features/interactions/interactionsSlice";

export default function App() {
  const dispatch = useDispatch();
  const mode = useSelector((state) => state.ui.mode);
  const error = useSelector((state) => state.interactions.error);

  useEffect(() => {
    dispatch(fetchHistory());
    dispatch(fetchSummary());
  }, [dispatch]);

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div className="hero-copy">
          <span className="eyebrow">AI-First CRM HCP Module</span>
          <h1>Log Interaction Screen</h1>
          <p>
            Medical representatives can capture doctor interactions through a structured form or
            natural language chat, while LangGraph routes tasks and Groq extracts CRM data.
          </p>
        </div>
        <ModeToggle />
      </section>

      {error ? <div className="error-banner">{error}</div> : null}

      <section className="content-grid">
        <div className="primary-column">{mode === "form" ? <StructuredForm /> : <ChatPanel />}</div>
        <div className="secondary-column">
          <SummaryPanel />
          <HistoryPanel />
        </div>
      </section>
    </main>
  );
}
