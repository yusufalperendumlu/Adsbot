import React, { useMemo, useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { channelColors } from "@/utils/channelColors";
import type {
  TrafficDateMetric,
  FormattedChartData,
} from "@/types/Charts.type";

const UsersOverTimeChart: React.FC = () => {
  const [trafficData, setTrafficData] = useState<TrafficDateMetric[]>([]);

  useEffect(() => {
    fetch("/Traffic_acquisition.json")
      .then((res) => res.json())
      .then((data) => setTrafficData(data.data.trafficDateMetrics))
      .catch((err) => console.error("Failed to load JSON:", err));
  }, []);

  const formattedData = useMemo((): FormattedChartData[] => {
    const dataMap: { [date: string]: FormattedChartData } = {};

    trafficData.forEach((channel) => {
      const channelName = channel.dimensionValue;
      channel.metricValue.forEach((metric) => {
        const { date, value } = metric;
        if (!dataMap[date]) {
          const displayDate = new Date(date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          });
          dataMap[date] = { date: displayDate };
        }
        const numericValue = Number(value) || 0;
        dataMap[date][channelName] = numericValue;
      });
    });

    return Object.values(dataMap).sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  }, [trafficData]);

  return (
    <div className="bg-white">
      <p className="text-base font-light mb-4">
        Users by Session default channel group over time
      </p>
      <ResponsiveContainer width="100%" height={350}>
        <LineChart
          data={formattedData}
          margin={{ top: 20, right: 20, left: 0, bottom: 0 }}
        >
          <XAxis
            dataKey="date"
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: "#d1d5db" }}
          />
          <YAxis
            ticks={[0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500]}
            tick={{ fontSize: 12 }}
            axisLine={{ stroke: "#d1d5db" }}
          />
          <CartesianGrid stroke="#e5e7eb" vertical={false} horizontal={true} />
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
          {Object.keys(channelColors).map((channel) => (
            <Line
              key={channel}
              type="linear"
              dataKey={channel}
              stroke={channelColors[channel]}
              strokeWidth={2}
              dot={{ r: 1 }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UsersOverTimeChart;
