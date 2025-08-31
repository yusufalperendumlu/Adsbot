import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";
import type { TrafficBarMetric } from "@/types/Charts.type";

const UsersByChannelChart = () => {
  const [trafficData, setTrafficData] = useState<TrafficBarMetric[]>([]);

  useEffect(() => {
    fetch("/Traffic_acquisition.json")
      .then((res) => res.json())
      .then((data) => setTrafficData(data.data.trafficBarMetrics))
      .catch((err) => console.error("Failed to load JSON:", err));
  }, []);

  const sortedData = [...trafficData].sort(
    (a, b) => b.metricValue - a.metricValue
  );

  return (
    <div className=" bg-white hover:border-none">
      <p className="text-base font-light mb-4">
        Users by Session default channel group
      </p>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart
          data={sortedData}
          layout="vertical"
          margin={{ top: 20, right: 20, left: -20, bottom: 0 }}
        >
          <XAxis
            type="number"
            ticks={[0, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]}
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: "#d1d5db" }}
          />
          <YAxis
            type="category"
            dataKey="dimensionValue"
            width={120}
            tick={{ fontSize: 12 }}
          />
          <CartesianGrid stroke="#e5e7eb" vertical={true} horizontal={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "12px",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
            formatter={(value) => {
              return Number(value).toLocaleString();
            }}
          />
          <Bar
            dataKey="metricValue"
            fill="#67C090"
            barSize={20}
            radius={[0, 10, 10, 0]}
          >
            {sortedData.map((entry) => (
              <Cell key={`cell-${entry.dimensionValue}`} fill={"#67C090"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UsersByChannelChart;
