
import React from 'react';
import { 
  Globe
} from 'lucide-react';
import { DashboardType } from './types';

export const BRANDS = ['红之', 'TUCO'];
export const PRODUCT_LINES: Record<string, string[]> = {
  '红之': ['全部', '洁面系列', '卸妆系列', '面膜系列', '精华系列'],
  'TUCO': ['全部', '美白系列', '修复系列']
};

export const BRAND_STORES: Record<string, string[]> = {
  '红之': ['Hungchi红之护肤旗舰店', '红之官方旗舰店'],
  'TUCO': ['TUCO官方旗舰店']
};

export const DASHBOARDS = [
  { id: DashboardType.MULTI_PLATFORM_OVERVIEW, label: '多平台总览看板', icon: <Globe className="w-5 h-5"/> }
];
