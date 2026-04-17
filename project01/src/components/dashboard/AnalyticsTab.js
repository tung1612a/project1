function AnalyticsTab() {
  const kpis = [
    { label: "Năng suất tuần", value: "89%", delta: "+3.1%" },
    { label: "Tiêu hao nước", value: "12.4m³", delta: "-1.6%" },
    { label: "Điểm sức khỏe đất", value: "8.7/10", delta: "+0.4" }
  ];

  const topZones = [
    { zone: "Khu A", yield: "93%", status: "Ổn định" },
    { zone: "Khu B", yield: "87%", status: "Cần theo dõi" },
    { zone: "Khu C", yield: "84%", status: "Ổn định" }
  ];

  return (
    <div className="tab-layout">
      <section className="dashboard-panel">
        <h2>Phân tích tổng quan</h2>
        <p>
          Theo dõi hiệu suất theo khu vực, mức tiêu hao tài nguyên và các chỉ số chính để tối ưu vận hành.
        </p>
      </section>

      <section className="kpi-strip">
        {kpis.map((item) => (
          <article key={item.label} className="metric-card">
            <p>{item.label}</p>
            <strong>{item.value}</strong>
            <span>{item.delta} so với kỳ trước</span>
          </article>
        ))}
      </section>

      <section className="panel-grid panel-grid--2">
        <article className="dashboard-panel">
          <h3>Khu vực hiệu suất cao</h3>
          <ul className="info-list">
            {topZones.map((zone) => (
              <li key={zone.zone}>
                <strong>{zone.zone}</strong>
                <span>{zone.yield}</span>
                <small>{zone.status}</small>
              </li>
            ))}
          </ul>
        </article>

        <article className="dashboard-panel">
          <h3>Khuyến nghị hành động</h3>
          <ul className="check-list">
            <li>Ưu tiên tưới thông minh cho khu B vào khung 05:00 - 07:00.</li>
            <li>Tăng tần suất kiểm tra pH đất ở khu C lên 2 lần/ngày.</li>
            <li>Giảm 8% lưu lượng tưới tại khu A để tiết kiệm nước.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}

export default AnalyticsTab;
