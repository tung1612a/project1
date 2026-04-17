function IrrigationTab() {
  const plans = [
    { zone: "Khu A", time: "05:30", duration: "18 phút", mode: "Tự động" },
    { zone: "Khu B", time: "06:00", duration: "22 phút", mode: "Tự động" },
    { zone: "Khu C", time: "17:20", duration: "15 phút", mode: "Thủ công" }
  ];

  return (
    <div className="tab-layout">
      <section className="dashboard-panel">
        <h2>Điều phối hệ thống tưới</h2>
        <p>Quản lý lịch tưới theo khu vực, chế độ vận hành và mức tiêu thụ nước theo thời gian thực.</p>
      </section>

      <section className="panel-grid panel-grid--3">
        <article className="metric-card metric-card--soft">
          <p>Độ ẩm đất trung bình</p>
          <strong>67%</strong>
          <span>Mục tiêu: 65% - 72%</span>
        </article>
        <article className="metric-card metric-card--soft">
          <p>Tổng nước đã dùng hôm nay</p>
          <strong>8.6m³</strong>
          <span>Giảm 4% so với hôm qua</span>
        </article>
        <article className="metric-card metric-card--soft">
          <p>Van đang mở</p>
          <strong>3/12</strong>
          <span>Trạng thái ổn định</span>
        </article>
      </section>

      <section className="dashboard-panel">
        <h3>Lịch tưới trong ngày</h3>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Khu vực</th>
                <th>Giờ bắt đầu</th>
                <th>Thời lượng</th>
                <th>Chế độ</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr key={`${plan.zone}-${plan.time}`}>
                  <td>{plan.zone}</td>
                  <td>{plan.time}</td>
                  <td>{plan.duration}</td>
                  <td>{plan.mode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default IrrigationTab;
