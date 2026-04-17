function SensorsTab() {
  const sensors = [
    { id: "TMP-01", type: "Nhiệt độ", zone: "Khu A", battery: "92%", signal: "Mạnh", state: "Online" },
    { id: "HUM-04", type: "Độ ẩm đất", zone: "Khu B", battery: "78%", signal: "Tốt", state: "Online" },
    { id: "LUX-02", type: "Ánh sáng", zone: "Khu C", battery: "61%", signal: "Trung bình", state: "Bảo trì" }
  ];

  return (
    <div className="tab-layout">
      <section className="dashboard-panel">
        <h2>Mạng lưới cảm biến</h2>
        <p>Theo dõi trạng thái thiết bị, pin và tín hiệu để đảm bảo dữ liệu đầu vào luôn chính xác.</p>
      </section>

      <section className="panel-grid panel-grid--3">
        <article className="metric-card metric-card--soft">
          <p>Tổng cảm biến</p>
          <strong>42</strong>
          <span>39 online, 3 bảo trì</span>
        </article>
        <article className="metric-card metric-card--soft">
          <p>Pin trung bình</p>
          <strong>81%</strong>
          <span>Ngưỡng cảnh báo dưới 30%</span>
        </article>
        <article className="metric-card metric-card--soft">
          <p>Độ trễ dữ liệu</p>
          <strong>1.4s</strong>
          <span>Đạt chuẩn thời gian thực</span>
        </article>
      </section>

      <section className="dashboard-panel">
        <h3>Thiết bị gần đây</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Loại</th>
                <th>Khu vực</th>
                <th>Pin</th>
                <th>Tín hiệu</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {sensors.map((sensor) => (
                <tr key={sensor.id}>
                  <td>{sensor.id}</td>
                  <td>{sensor.type}</td>
                  <td>{sensor.zone}</td>
                  <td>{sensor.battery}</td>
                  <td>{sensor.signal}</td>
                  <td>{sensor.state}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default SensorsTab;
