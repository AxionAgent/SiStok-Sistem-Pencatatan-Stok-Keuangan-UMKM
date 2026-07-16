export default function StatCard({ label, value, color = "" }) {
  return (
    <div className={`stat-card ${color}`}>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </div>
  );
}
