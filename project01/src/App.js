import { useState } from "react";
import './App.css';
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import DashboardContent from "./components/DashboardContent";

function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleToggleSidebar = () => {
    setIsSidebarOpen((prevState) => !prevState);
  };

  return (
    <div className="dashboard-container">
      <Sidebar isOpen={isSidebarOpen} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="dashboard-wrapper">
        <Header onToggleSidebar={handleToggleSidebar} />
        <DashboardContent activeTab={activeTab} />
      </div>
    </div>
  );
}

export default App;
