import { Card, CardContent } from "@/components/ui/card";

import { networkColors } from "@/utils/networkColors";
import { networkLabels } from "@/utils/labels";
import { TbWorldWww } from "react-icons/tb";

import PerformingNetworkArea from "@/components/modal/PerformingNetworkArea";

const PerformingNetwork = () => {
  return (
    <Card className="p-6">
      <CardContent className="space-y-6 flex flex-col">
        <div className="flex items-baseline justify-baseline flex-col gap-y-4">
          <div className="flex items-center justify-between w-full">
            <h2 className="text-base font-medium text-gray-800 ">
              Summary of how your ads are performing on these networks
            </h2>
            <span className="bg-emerald-50 p-1 rounded-full hover:bg-emerald-100 transition-all duration-200  ease-in-out">
              <TbWorldWww className="text-emerald-500" />
            </span>
          </div>
          <div className="flex space-x-3 flex-wrap space-y-3">
            {networkLabels.map(({ key, label }) => (
              <div
                key={key}
                className="flex items-center space-x-2 border-2 rounded-full w-36 px-2 py-0.5"
              >
                <span
                  className={`w-3 h-3 rounded-full`}
                  style={{
                    backgroundColor:
                      networkColors[key as keyof typeof networkColors],
                  }}
                />
                <span className="text-sm font-medium text-gray-600">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <PerformingNetworkArea
          initialMetric={{ value: "clicks", label: "Clicks" }}
        />

        <PerformingNetworkArea
          initialMetric={{ value: "impressions", label: "Impressions" }}
        />
        <PerformingNetworkArea
          initialMetric={{ value: "conversions", label: "Conversions" }}
        />
      </CardContent>
    </Card>
  );
};

export default PerformingNetwork;
