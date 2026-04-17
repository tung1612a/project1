function ChartCard({ title, children }) {
  return (
    <section className="chart-container">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default ChartCard;
