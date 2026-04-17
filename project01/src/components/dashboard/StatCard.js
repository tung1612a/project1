function StatCard({ title, value, change, trend, icon: Icon }) {
  return (
    <article className="stat-card">
      <div className="stat-header">
        <h3>{title}</h3>
        <Icon size={24} className={`stat-icon ${trend}`} />
      </div>
      <div className="stat-value">{value}</div>
      <div className={`stat-change ${trend}`}>{change} so với tháng trước</div>
    </article>
  );
}

export default StatCard;
