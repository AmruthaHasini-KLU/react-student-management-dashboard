import { TrendingUp } from "lucide-react";

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="stat-card">
      <div>
        <p className="stat-label">{title}</p>
        <h2 className="stat-value">{value}</h2>
        <p className="stat-meta">
          <TrendingUp size={13} />
          Student Overview
        </p>
      </div>

      <div
        className="stat-icon-box"
        style={{ backgroundColor: `${color}18`, color }}
      >
        <Icon size={26} />
      </div>
    </div>
  );
}

export default StatCard;
