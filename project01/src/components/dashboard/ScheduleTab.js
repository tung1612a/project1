function ScheduleTab() {
  const timeline = [
    { time: "05:30", task: "Tưới khu A", owner: "Hệ thống tự động", priority: "Cao" },
    { time: "08:00", task: "Kiểm tra cảm biến độ ẩm", owner: "Team kỹ thuật", priority: "Trung bình" },
    { time: "14:30", task: "Bón dinh dưỡng khu B", owner: "Nhân sự vận hành", priority: "Cao" },
    { time: "17:20", task: "Tưới khu C", owner: "Hệ thống tự động", priority: "Thấp" }
  ];

  return (
    <div className="tab-layout">
      <section className="dashboard-panel">
        <h2>Lịch trình hoạt động</h2>
        <p>Sắp xếp công việc theo thời gian, mức ưu tiên và người phụ trách để vận hành liền mạch.</p>
      </section>

      <section className="dashboard-panel">
        <h3>Lịch hôm nay</h3>
        <ul className="timeline-list">
          {timeline.map((item) => (
            <li key={`${item.time}-${item.task}`}>
              <span>{item.time}</span>
              <div>
                <strong>{item.task}</strong>
                <p>{item.owner}</p>
              </div>
              <small>{item.priority}</small>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default ScheduleTab;
