import React from "react";
import "./Dashboard.css";
import OverviewTab from "./dashboard/OverviewTab";
import AnalyticsTab from "./dashboard/AnalyticsTab";
import IrrigationTab from "./dashboard/IrrigationTab";
import SensorsTab from "./dashboard/SensorsTab";
import ScheduleTab from "./dashboard/ScheduleTab";
import AlertsTab from "./dashboard/AlertsTab";
import SettingsTab from "./dashboard/SettingsTab";

const tabContentMap = {
  overview: () => <OverviewTab />,
  analytics: () => <AnalyticsTab />,
  irrigation: () => <IrrigationTab />,
  sensors: () => <SensorsTab />,
  schedule: () => <ScheduleTab />,
  alerts: () => <AlertsTab />,
  settings: () => <SettingsTab />
};

function DashboardContent({ activeTab }) {
  const renderTab =
    tabContentMap[activeTab] ||
    (() => (
      <section className="dashboard-panel">
        <h2>Không có dữ liệu</h2>
        <p>Vui lòng chọn một tab khác để xem nội dung.</p>
      </section>
    ));

  return <main className={`dashboard-main dashboard-main--${activeTab}`}>{renderTab()}</main>;
}

export default DashboardContent;