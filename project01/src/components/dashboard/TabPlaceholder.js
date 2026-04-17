function TabPlaceholder({ title, description }) {
  return (
    <section className="dashboard-panel">
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  );
}

export default TabPlaceholder;
