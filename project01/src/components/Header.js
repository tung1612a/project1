import React, { useState } from "react";
import { Bell, Menu, Settings, User } from "lucide-react";
import "./Dashboard.css";

function Header({ onToggleSidebar }) {
  const [notifications] = useState([
    { id: 1, message: "Cảm biến nhiệt độ vượt ngưỡng", time: "2 phút trước", urgent: true },
    { id: 2, message: "Lịch tưới nước hoàn thành", time: "10 phút trước", urgent: false },
    { id: 3, message: "Cập nhật firmware mới", time: "1 giờ trước", urgent: false }
  ]);

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button className="sidebar-toggle" onClick={onToggleSidebar}>
          <Menu size={24} />
        </button>
        <div className="header-title-group">
          <h1>Smart Farm Dashboard</h1>
          <p>Theo dõi trạng thái vận hành theo thời gian thực</p>
        </div>
      </div>
      <div className="header-right">
        <div className="notification-dropdown">
          <button className="notification-btn">
            <Bell size={20} />
            <span className="notification-badge">{notifications.filter((item) => item.urgent).length}</span>
          </button>
          <div className="notification-menu">
            {notifications.map((notification) => (
              <div key={notification.id} className={`notification-item ${notification.urgent ? "urgent" : ""}`}>
                <p>{notification.message}</p>
                <small>{notification.time}</small>
              </div>
            ))}
          </div>
        </div>
        <button className="header-btn">
          <Settings size={20} />
        </button>
        <button className="header-btn">
          <User size={20} />
        </button>
      </div>
    </header>
  );
}

export default Header;