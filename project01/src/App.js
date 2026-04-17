import React, { useState } from "react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";
import "./components/Dashboard.css";

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (window.innerWidth <= 1024) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="dashboard-container">
      <Sidebar isOpen={sidebarOpen} activeTab={activeTab} onTabChange={handleTabChange} />
      {sidebarOpen && (
        <button className="dashboard-overlay" onClick={() => setSidebarOpen(false)} aria-label="Dong sidebar" />
      )}
      <div className="dashboard-wrapper">
        <Header onToggleSidebar={toggleSidebar} />
        <DashboardContent activeTab={activeTab} />
      </div>
    </div>
  );
}

export default App;
