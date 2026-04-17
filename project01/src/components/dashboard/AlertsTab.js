function AlertsTab() {
  const alerts = [
    { title: "Nhiệt độ vượt ngưỡng", level: "Critical", source: "TMP-01", time: "2 phút trước" },
    { title: "Độ ẩm đất giảm nhanh", level: "Warning", source: "HUM-11", time: "12 phút trước" },
    { title: "Pin cảm biến thấp", level: "Info", source: "LUX-02", time: "30 phút trước" }
  ];

  return (
    <div className="tab-layout">
      <section className="dashboard-panel">
        <h2>Cảnh báo & Thông báo</h2>
        <p>Ưu tiên xử lý các cảnh báo quan trọng để hạn chế rủi ro và đảm bảo hệ thống hoạt động ổn định.</p>
      </section>

      <section className="panel-grid panel-grid--3">
        <article className="metric-card metric-card--soft">
          <p>Cảnh báo mới</p>
          <strong>7</strong>
          <span>3 cần xử lý ngay</span>
        </article>
        <article className="metric-card metric-card--soft">
          <p>Sự cố đã đóng</p>
          <strong>24</strong>
          <span>Trong 7 ngày gần nhất</span>
        </article>
        <article className="metric-card metric-card--soft">
          <p>Thời gian phản hồi</p>
          <strong>4.8 phút</strong>
          <span>Giảm 12% so với tuần trước</span>
        </article>
      </section>

      <section className="dashboard-panel">
        <h3>Danh sách cảnh báo</h3>
        <ul className="alert-list">
          {alerts.map((alert) => (
            <li key={`${alert.source}-${alert.title}`}>
              <div>
                <strong>{alert.title}</strong>
                <p>{alert.source}</p>
              </div>
              <span>{alert.level}</span>
              <small>{alert.time}</small>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AlertsTab;
