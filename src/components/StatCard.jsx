function StatCard({
  icon,
  title,
  value,
  change,
  type = "purple",
}) {
  return (
    <div className={`stat-card ${type}`}>
      <div className="stat-top">
        <div className="stat-icon">
          {icon}
        </div>

        <span className="stat-menu">•••</span>
      </div>

      <div className="stat-info">
        <p>{title}</p>

        <h2>{value}</h2>

        <span className="stat-change">
          {change}
        </span>
      </div>
    </div>
  );
}

export default StatCard;