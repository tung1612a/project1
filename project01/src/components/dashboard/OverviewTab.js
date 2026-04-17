import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { Activity, TrendingDown, TrendingUp } from "lucide-react";
import StatCard from "./StatCard";
import ChartCard from "./ChartCard";
import { cropData, sensorStatus, temperatureData } from "./data";

const stats = [
  { title: "Năng suất trung bình", value: "87%", change: "+5.2%", trend: "up", icon: TrendingUp },
  { title: "Tiết kiệm nước", value: "23%", change: "+2.1%", trend: "up", icon: TrendingUp },
  { title: "Chi phí vận hành", value: "12%", change: "-3.4%", trend: "down", icon: TrendingDown },
  { title: "Hiệu suất hệ thống", value: "94%", change: "+1.8%", trend: "up", icon: Activity }
];

function OverviewTab() {
  return (
    <div className="dashboard-grid">
      <section className="stats-grid" aria-label="Thong ke tong quan">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <ChartCard title="Nhiệt độ & Độ ẩm (24h qua)">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={temperatureData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="temp" stroke="#6366f1" name="Nhiệt độ (°C)" />
            <Line type="monotone" dataKey="humidity" stroke="#10b981" name="Độ ẩm (%)" />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Năng suất theo loại cây trồng">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={cropData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="crop" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="yield" fill="#6366f1" name="Năng suất (%)" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Trạng thái cảm biến">
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={sensorStatus}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={86}
              fill="#6366f1"
              dataKey="value"
            >
              {sensorStatus.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

export default OverviewTab;
