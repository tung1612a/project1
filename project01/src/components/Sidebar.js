import React from "react";
import { AlertTriangle, BarChart3, Calendar, Droplets, Home, Settings, Thermometer } from "lucide-react";
import "./Dashboard.css";

const menuItems = [
  { id: "overview", label: "Tổng quan", icon: Home },
  { id: "analytics", label: "Phân tích", icon: BarChart3 },
  { id: "irrigation", label: "Tưới nước", icon: Droplets },
  { id: "sensors", label: "Cảm biến", icon: Thermometer },
  { id: "schedule", label: "Lịch trình", icon: Calendar },
  { id: "alerts", label: "Cảnh báo", icon: AlertTriangle },
  { id: "settings", label: "Cài đặt", icon: Settings }
];

function Sidebar({ isOpen, activeTab, onTabChange }) {
  return (
    <aside className={`dashboard-sidebar ${isOpen ? 'open' : ''}`}>
      <div className="sidebar-brand">
        <strong>FarmOS</strong>
        <span>Control center</span>
      </div>
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => onTabChange(item.id)}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;