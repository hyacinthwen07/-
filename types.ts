
export enum DashboardType {
  MEDIA_OVERVIEW = 'media_overview',
  DOUYIN_MEDIA = 'douyin_media',
  XHS_MEDIA = 'xhs_media',
  MULTI_PLATFORM_OVERVIEW = 'multi_platform_overview'
}

export interface MetricData {
  label: string;
  value: string | number;
  subValue?: string | number;
  completion?: number;
  trend?: 'up' | 'down';
  unit?: string;
}

export interface FilterState {
  date: string;
  brand: string;
  period: 'day' | 'week' | 'month' | 'quarter' | 'year';
  productLine: string;
}
