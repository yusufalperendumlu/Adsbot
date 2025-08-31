import { useEffect, useState } from "react";
import { SummaryBarChart } from "@/components/charts/SummaryBarChart";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardContent } from "@/components/ui/card";
import type {
  NetworkMetrics,
  MetricValues,
  PerformingNetworkData,
} from "@/types/Charts.type";

import { IoChevronDown } from "react-icons/io5";
import { networkColors } from "@/utils/networkColors";
import { networkLabels } from "@/utils/labels";

type MetricOption = {
  value: string;
  label: string;
};

const PerformingNetworkArea: React.FC<{ initialMetric: MetricOption }> = ({
  initialMetric,
}) => {
  const [data, setData] = useState<NetworkMetrics>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/performing_networks.json")
      .then((response) => response.json())
      .then((res: PerformingNetworkData) => {
        if (res?.status?.success && res.data.length > 0) {
          setData(res.data[0].networkMetrics);
        }
      })
      .catch(() => {
        console.error("Failed to fetch performing networks");
      })
      .finally(() => setLoading(false));
  }, []);

  const [selectedMetric, setSelectedMetric] = useState(initialMetric);

  const currentData = data[selectedMetric.value] as MetricValues | undefined;

  if (loading) {
    return (
      <Card className="p-6">
        <CardContent>Loading...</CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 flex flex-col pb-4 border-b-[1px] last:border-b-0">
      <div className="flex items-center space-x-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="px-4 border-none rounded-md text-sm font-normal transition-colors hover:bg-gray-100">
              {selectedMetric.label}
              <IoChevronDown className="inline-block ml-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-48">
            {Object.keys(data).map((key) => {
              const metric = {
                value: key,
                label: key
                  .replace(/_/g, " ")
                  .replace(/\b\w/g, (l) => l.toUpperCase()),
              };
              return (
                <DropdownMenuItem
                  key={metric.value}
                  onSelect={(e) => {
                    e.preventDefault();
                    setSelectedMetric(metric);
                  }}
                >
                  {metric.label}
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex-1 ">
        {currentData ? (
          <SummaryBarChart data={currentData} />
        ) : (
          <div className="text-sm text-gray-500">No data</div>
        )}
      </div>

      <div className="flex items-center space-x-6 flex-wrap space-y-3">
        {currentData &&
          networkLabels.map(({ key }) => {
            const value = currentData[key] ?? 0;
            return (
              <div
                key={key}
                className="flex items-center space-x-2 border-2 rounded-full w-36 px-2 py-0.5"
              >
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: networkColors[key] }}
                />
                <span className="text-sm font-medium">
                  {typeof value === "number" ? value.toFixed(2) + "%" : value}
                </span>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default PerformingNetworkArea;
