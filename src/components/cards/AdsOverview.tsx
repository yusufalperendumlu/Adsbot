import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { IoRocket, IoTrendingUp, IoChevronDown } from "react-icons/io5";
import { AiOutlineDollar } from "react-icons/ai";

import type { AdsOverviewData } from "@/types/Charts.type";

import { formatNumber } from "@/utils/helpers";

export default function AdsOverview() {
  const [timeRange, setTimeRange] = useState("Last 30 days");
  const [adsData, setAdsData] = useState<AdsOverviewData>([]);

  useEffect(() => {
    fetch("/ads_overview.json")
      .then((res) => res.json())
      .then((json) => {
        setAdsData(json.data.data);
      })
      .catch((err) => {
        throw new Error(err);
      });
  }, []);

  const filterAdsByTimeRange = (ads: AdsOverviewData, range: string) => {
    const today = new Date();

    return ads.filter((ad) => {
      const adDate = new Date(ad.dateStart);
      if (range === "Last 30 days") {
        const past30 = new Date(today);
        past30.setDate(today.getDate() - 30);
        return adDate >= past30 && adDate <= today;
      }
      if (range === "Last 7 days") {
        const past7 = new Date(today);
        past7.setDate(today.getDate() - 7);
        return adDate >= past7 && adDate <= today;
      }
      if (range === "Yesterday") {
        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);
        return (
          adDate.getFullYear() === yesterday.getFullYear() &&
          adDate.getMonth() === yesterday.getMonth() &&
          adDate.getDate() === yesterday.getDate()
        );
      }
      return true;
    });
  };

  return (
    <div className="px-4 py-4 bg-white border rounded-lg shadow-sm font-sans ">
      <div className="flex justify-between items-start pb-2 border-b-[1px] border-gray-200">
        <div className="flex items-start flex-col">
          <h2 className="text-base font-medium text-gray-800">Ads Overview</h2>
          <DropdownMenu>
            <DropdownMenuTrigger
              asChild
              className="text-xs hover:bg-transparent"
            >
              <Button variant="ghost" className="-ml-3 text-gray-500 ">
                {timeRange}
                <IoChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onSelect={() => setTimeRange("Last 30 days")}>
                Last 30 days
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTimeRange("Last 7 days")}>
                Last 7 days
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTimeRange("Yesterday")}>
                Yesterday
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button
          variant="outline"
          size="icon"
          className="h-10 w-10 rounded-full flex-shrink-0 bg-cyan-50 hover:bg-cyan-100 border-none"
        >
          <IoRocket className="h-5 w-5 text-cyan-500" />
        </Button>
      </div>

      <div>
        {filterAdsByTimeRange(adsData, timeRange).map((ad, index) => (
          <div key={index} className="py-2 border-b last:border-0">
            <h3 className="font-medium text-base text-gray-700">
              {ad?.adName}
            </h3>
            <div className="flex items-center gap-6 mt-3 text-sm text-gray-800">
              <span className="flex items-center gap-3 font-medium">
                Impressions:{" "}
                <IoTrendingUp className="h-4 w-4 text-gray-600 border-l-[1px] border-b-[1px] border-gray-400" />
                <span>{formatNumber(ad.impressions)}</span>
              </span>
              <span className="flex items-center gap-3 font-medium">
                Spend: <AiOutlineDollar className="h-4 w-4 text-gray-400" />
                <strong className="font-medium text-gray-800">
                  {formatNumber(ad.spend)}
                </strong>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
