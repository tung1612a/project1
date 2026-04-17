function SettingsTab() {
  const settings = [
    { name: "Ngưỡng nhiệt độ", value: "18°C - 34°C", type: "Môi trường" },
    { name: "Ngưỡng độ ẩm đất", value: "60% - 75%", type: "Tưới nước" },
    { name: "Tần suất đồng bộ dữ liệu", value: "30 giây/lần", type: "Hệ thống" },
    { name: "Kênh thông báo", value: "Email + SMS", type: "Thông báo" }
  ];

  return (
    <div className="tab-layout">
      <section className="dashboard-panel">
        <h2>Cài đặt hệ thống</h2>
        <p>Quản lý cấu hình vận hành, ngưỡng cảnh báo và các thiết lập thông báo cho toàn bộ nông trại.</p>
      </section>

      <section className="panel-grid panel-grid--2">
        <article className="dashboard-panel">
          <h3>Cấu hình hiện tại</h3>
          <ul className="info-list">
            {settings.map((setting) => (
              <li key={setting.name}>
                <strong>{setting.name}</strong>
                <span>{setting.value}</span>
                <small>{setting.type}</small>
              </li>
            ))}
          </ul>
        </article>

        <article className="dashboard-panel">
          <h3>Quy trình khuyến nghị</h3>
          <ul className="check-list">
            <li>Rà soát ngưỡng cảnh báo mỗi 2 tuần để phù hợp thời tiết thực tế.</li>
            <li>Đồng bộ quyền truy cập theo vai trò quản trị viên và kỹ thuật viên.</li>
            <li>Bật xác thực hai lớp cho tài khoản quản trị quan trọng.</li>
          </ul>
        </article>
      </section>
    </div>
  );
}

export default SettingsTab;
