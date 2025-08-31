import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { MetricValues } from "@/types/Charts.type";
import { networkColors } from "@/utils/networkColors";

import { networkLabels } from "@/utils/labels";

interface SummaryBarChartProps {
  data: MetricValues;
}

export function SummaryBarChart({ data }: SummaryBarChartProps) {
  if (!data || Object.keys(data).length === 0) {
    return (
      <div className="w-full h-8 bg-gray-200 rounded-lg flex items-center justify-center">
        <span className="text-xs text-gray-500">No data available</span>
      </div>
    );
  }

  const total = Object.values(data).reduce(
    (sum, value) => sum + (Number(value) || 0),
    0
  );

  if (total === 0) {
    return (
      <div className="w-full h-8 bg-gray-200 rounded-lg flex items-center justify-center">
        <span className="text-xs text-gray-500">No data to display</span>
      </div>
    );
  }

  const percentages = Object.entries(data)
    .map(([network, value]) => ({
      network,
      value: Number(value) || 0,
      percentage: ((Number(value) || 0) / total) * 100,
    }))
    .filter((item) => item.percentage > 0);

  return (
    <div className="w-full space-y-3">
      <div className="flex h-8 w-full rounded-lg overflow-hidden bg-gray-100 shadow-sm">
        <TooltipProvider>
          {percentages.map(({ network, percentage }) => (
            <Tooltip key={network}>
              <TooltipTrigger asChild>
                <div
                  style={{
                    width: `${percentage}%`,
                    backgroundColor:
                      networkColors[network as keyof typeof networkColors],
                  }}
                  className="h-full flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity"
                />
              </TooltipTrigger>
              <TooltipContent className="bg-gray-900 text-white border-gray-700">
                <div className="text-center">
                  <p className="font-medium">
                    {
                      networkLabels.find((label) => label.key === network)
                        ?.label
                    }
                  </p>
                  <p className="text-sm">{percentage.toFixed(2)}%</p>
                </div>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </div>
    </div>
  );
}
