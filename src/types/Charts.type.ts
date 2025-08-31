export interface ChannelMetric {
  channel: string;
  users: number;
  sessions: number;
  interactions: number;
  avgEngagement: string;
  engagementRate: string;
  eventCount: number;
  conversions: number;
  totalRevenue: number;
}
export interface MetricValue {
  date: string;
  value: number;
}

export interface TrafficDateMetric {
  dimensionValue: string;
  metricValue: MetricValue[];
}

export interface FormattedChartData {
  date: string;
  [key: string]: string | number;
}

export interface TrafficBarMetric {
  dimensionValue: string;
  metricValue: number;
}

export interface ReportMetricColumn {
  name: string;
  options: {
    filter: boolean;
    sort: boolean;
    display: boolean;
    formatted: boolean;
  };
  label: string;
}

export type ReportMetricRows = (string | number)[][];

export type AdsOverviewData = {
  dateStart: string;
  dateStop: string;
  adName: string;
  impressions: number;
  spend: number;
}[];

export type MetricValues = {
  search: number;
  search_partners: number;
  content: number;
  youtube: number;
  mixed: number;
};

export type NetworkMetrics = {
  [key: string]: MetricValues;
};

export type PerformingNetworkData = {
  status: {
    success: boolean;
  };
  data: {
    networkMetrics: NetworkMetrics;
  }[];
}
