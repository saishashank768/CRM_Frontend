import { useSelector } from "react-redux";

function MetricCard({ label, value }) {
  return (
    <div className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

export default function SummaryPanel() {
  const summary = useSelector((state) => state.interactions.summary);

  if (!summary) {
    return (
      <section className="panel compact-panel">
        <h2>Summary</h2>
        <p>No summary data yet.</p>
      </section>
    );
  }

  return (
    <section className="panel compact-panel">
      <div className="panel-heading">
        <div>
          <h2>Summary</h2>
          <p>Quick analytics from interaction history.</p>
        </div>
      </div>

      <div className="metrics-grid">
        <MetricCard label="Total Meetings" value={summary.total_meetings} />
        <MetricCard
          label="Positive"
          value={summary.sentiment_count.positive || 0}
        />
        <MetricCard label="Neutral" value={summary.sentiment_count.neutral || 0} />
        <MetricCard
          label="Negative"
          value={summary.sentiment_count.negative || 0}
        />
      </div>

      <div className="tag-stack">
        {Object.entries(summary.product_count).map(([product, count]) => (
          <span className="tag" key={product}>
            {product}: {count}
          </span>
        ))}
      </div>
    </section>
  );
}
