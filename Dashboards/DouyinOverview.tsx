
import React, { useState, useEffect, useMemo } from 'react';
import { MetricCard, FilterBar, Select, Table, Section, SegmentedControl, formatNumber, SearchableMultiSelect, MultiSelect } from '../components/SharedUI';
import { DistributionChart, StackedBarChart, TrendChart, COLORS } from '../components/Charts';
import { BRANDS } from '../constants';
import { 
  TrendingUp, PieChart as PieIcon, BarChart3, Users2, HelpCircle, GitFork, 
  ChevronDown, ChevronRight, LineChart, ShoppingCart, ShieldAlert, Zap, 
  Activity, Wallet, BarChart4, ArrowUpRight, ArrowDownRight, BarChart,
  UserCheck, Award, List, History
} from 'lucide-react';
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DouyinOverview: React.FC = () => {
  const [granularity, setGranularity] = useState('日');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-01-12');
  
  // 新增对照期时间状态
  const [contrastStartDate, setContrastStartDate] = useState('2025-12-01');
  const [contrastEndDate, setContrastEndDate] = useState('2025-12-12');
  
  const [filter, setFilter] = useState({ 
    brand: '红之', 
    store: '全部店铺',
    mode: '全部',
    channel: '全部渠道'
  });

  // 局部筛选器状态
  const [localLevel2, setLocalLevel2] = useState('全部');
  
  // 费用分析局部筛选 - 拆分为Tab状态
  const [expenseTableTab, setExpenseTableTab] = useState<'自营' | '达播'>('自营');
  const [expenseChartTab, setExpenseChartTab] = useState<'线图趋势' | '堆积分布'>('线图趋势');

  // 三级渠道图表局部筛选
  const [chartLevel1, setChartLevel1] = useState('全部');
  const [chartLevel2, setChartLevel2] = useState('全部');

  // 达人筛选器多选状态
  const [selectedInfluencerNames, setSelectedInfluencerNames] = useState<string[]>(['全部']);

  // 指标看板状态
  const [activeMetricCategory, setActiveMetricCategory] = useState('GMV分析');
  const [activeMetric, setActiveMetric] = useState('GMV');
  const [selectedChannelMetric, setSelectedChannelMetric] = useState('GMV');

  // 新老客指标 Tab 状态
  const [activeCustomerTab, setActiveCustomerTab] = useState<'总计' | '新客' | '老客'>('总计');

  const OVERVIEW_STORES: Record<string, string[]> = {
    '红之': ['全部店铺', 'Hungchi红之护肤旗舰店', '红之官方旗舰店'],
    'TUCO': ['全部店铺', 'TUCO官方旗舰店']
  };

  const modeToChannels: Record<string, string[]> = {
    '全部': ['全部渠道', '自播', '商品卡', '短视频', '自营挂车', '合作', '达播挂车'],
    '自营': ['全部渠道', '自播', '商品卡', '短视频', '自营挂车'],
    '合作': ['全部渠道', '合作', '达播挂车']
  };

  const handleBrandChange = (newBrand: string) => {
    setFilter({ ...filter, brand: newBrand, store: '全部店铺' });
  };

  const handleModeChange = (newMode: string) => {
    setFilter({ ...filter, mode: newMode, channel: '全部渠道' });
  };

  const formatLabel = (date: Date, granularity: string) => {
    const y = date.getFullYear();
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const d = date.getDate().toString().padStart(2, '0');
    switch (granularity) {
      case '日': return `${y}-${m}-${d}`;
      case '周':
        const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
        const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
        const weekNum = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
        return `${y} ${weekNum.toString().padStart(2, '0')}W`;
      case '月': return `${y}${m}`;
      case '季': return `${y} Q${Math.floor(date.getMonth() / 3) + 1}`;
      case '半年': return date.getMonth() < 6 ? `${y} 上半年` : `${y} 下半年`;
      case '年': return `${y}`;
      default: return `${y}-${m}-${d}`;
    }
  };

  // 1. 指标配置定义
  const isFinancialDisabled = filter.channel !== '全部渠道';
  const isQianchuanDisabled = !['全部渠道', '自播', '商品卡', '自营挂车'].includes(filter.channel);

  const metricGroups: Record<string, any[]> = {
    'GMV分析': [
      { label: 'GMV', value: 8472500, budget: 9200000, completion: 92.1, mom: '↑ 7.8%', yoy: '↑ 9.2%', tooltip: '成交总额' },
      { label: '用户支付金额', value: 7854200, mom: '↑ 6.5%', yoy: '↑ 8.1%' },
      { label: '千川智能优惠券金额', value: 124500, mom: '↑ 15.2%', yoy: '↑ 22.4%', labelColorClass: 'text-orange-500' },
      { label: '电商平台补贴金额', value: 85400, mom: '↑ 10.1%', yoy: '↑ 14.5%', labelColorClass: 'text-blue-500' },
    ],
    'GSV分析': [
      { label: 'GSV', value: 6841200, budget: 7700000, completion: 88.8, mom: '↑ 6.8%', yoy: '↑ 9.0%', tooltip: '主营业务收入' },
      { label: '退款后用户支付金额(支付时间)', value: 6542100, mom: '↑ 5.8%', yoy: '↑ 7.5%' },
      { label: '退款后千川智能优惠券金额(支付时间)', value: 98500, mom: '↑ 12.1%', yoy: '↑ 18.2%', labelColorClass: 'text-orange-500' },
      { label: '退款后电商平台补贴金额(支付时间)', value: 65400, mom: '↑ 8.4%', yoy: '↑ 12.1%', labelColorClass: 'text-blue-500' },
    ],
    '销售分析': [
      { label: '财务端GMV', value: isFinancialDisabled ? '暂无数据' : 8124000, mom: isFinancialDisabled ? undefined : '↑ 7.5%', yoy: isFinancialDisabled ? undefined : '↑ 8.8%', labelColorClass: 'text-slate-600' },
      { label: '财务端GSV', value: isFinancialDisabled ? '暂无数据' : 6542000, mom: isFinancialDisabled ? undefined : '↑ 6.2%', yoy: isFinancialDisabled ? undefined : '↑ 7.1%', labelColorClass: 'text-slate-600' },
      { label: '成交订单数', value: 21200, mom: '↑ 4.8%', yoy: '↑ 2.9%' },
      { label: '成交人数', value: 15400, mom: '↑ 5.4%', yoy: '↑ 3.2%' },
      { label: '客单价', value: 324, mom: '↑ 2.1%', yoy: '↑ 1.5%' },
      { label: '千次曝光用户支付金额', value: 2450, mom: '↑ 4.2%', yoy: '↑ 6.5%', labelColorClass: 'text-emerald-600' },
      { label: '退款金额(支付时间)', value: 1245000, mom: '↘ 5.0%', yoy: '↑ 12.0%', labelColorClass: 'text-rose-600' },
      { label: '退款率(支付时间)', value: '14.7%', mom: '↘ 1.2%', yoy: '↑ 0.8%', labelColorClass: 'text-rose-600' },
    ],
    '流量分析': [
      { label: '商品曝光人数', value: 4521000, mom: '↑ 8.4%', yoy: '↑ 12.1%' },
      { label: '商品点击人数', value: 385400, mom: '↑ 6.2%', yoy: '↑ 9.5%' },
      { label: '商品点击率（人数）', value: '8.52%', mom: '↑ 1.2%', yoy: '↑ 0.5%', labelColorClass: 'text-blue-600' },
      { label: '商品转化率（人数）', value: '3.42%', mom: '↑ 0.2%', yoy: '↑ 0.1%', labelColorClass: 'text-blue-600' },
      { label: 'UV价值', value: 42.5, mom: '↑ 5.4%', yoy: '↑ 7.8%', labelColorClass: 'text-emerald-600' },
    ],
    '千川消耗': [
      { label: '千川消耗', value: isQianchuanDisabled ? '暂无数据' : 1542000, mom: isQianchuanDisabled ? undefined : '↑ 12.5%', yoy: isQianchuanDisabled ? undefined : '↑ 8.4%' },
      { label: '千川GMV ROI', value: 5.49, mom: '↑ 8.4%', yoy: '↑ 12.1%', labelColorClass: 'text-blue-600' },
      { label: '千川GSV ROI', value: 4.43, mom: '↑ 10.1%', yoy: '↑ 5.8%' },
      { label: '千川消耗预算已用进度', value: '77.1%', labelColorClass: 'text-orange-600 font-bold' },
    ],
    '整体消耗': [
      { label: '整体运营预估费用', value: 2458000, mom: '↑ 12.1%', yoy: '↑ 15.4%' },
      { label: '整体运营预估GSV ROI', value: 3.12, mom: '↑ 4.2%', yoy: '↑ 6.1%' },
      { label: '整体运营实际费用', value: 2906000, mom: '↑ 8.2%', yoy: '↑ 10.5%' },
      { label: '整体运营实际GSV ROI', value: 3.82, mom: '↑ 8.2%', yoy: '↑ 4.5%', labelColorClass: 'text-blue-700 font-bold' },
      { label: '整体费用预算已用进度', value: '82.4%', labelColorClass: 'text-emerald-600 font-bold' },
    ]
  };

  const gridLayoutMap: Record<string, string> = {
    'GMV分析': 'grid-cols-4',
    'GSV分析': 'grid-cols-4',
    '销售分析': 'grid-cols-4', 
    '流量分析': 'grid-cols-5',
    '千川消耗': 'grid-cols-4',
    '整体消耗': 'grid-cols-5',
  };

  const generateTrendData = (metric: string) => {
    const data = [];
    const count = granularity === '日' ? 12 : granularity === '周' ? 8 : 6;
    for (let i = 1; i <= count; i++) {
      let label = granularity === '日' ? `01-${i.toString().padStart(2, '0')}` : `2026-0${i}`;
      const isRate = metric.includes('率') || metric.includes('ROI') || metric.includes('进度') || metric.includes('价值') || metric.includes('客单价');
      const baseValue = isRate ? Math.random() * 5 + 3 : Math.random() * 500000 + 100000;
      data.push({
        name: label,
        [metric]: parseFloat(baseValue.toFixed(2))
      });
    }
    return data;
  };

  const trendData = useMemo(() => generateTrendData(activeMetric), [activeMetric, granularity, startDate, endDate]);

  const costItems = [
    { label: '千川消耗', value: 1542000, ratio: '53.1%', yoy: '↑ 12.5%', mom: '↑ 8.4%' },
    { label: '预估佣金支出', value: 845000, ratio: '29.1%', yoy: '↑ 15.2%', mom: '↑ 6.8%' },
    { label: '团长服务费', value: 124000, ratio: '4.3%', yoy: '↑ 5.1%', mom: '↘ 2.3%' },
    { label: '达人坑位费', value: 250000, ratio: '8.6%', yoy: '↑ 22.4%', mom: '↑ 12.1%' },
    { label: '挂车素材费', value: 45000, ratio: '1.5%', yoy: '↘ 8.2%', mom: '↘ 4.5%' },
    { label: '素材机构费', value: 100000, ratio: '3.4%', yoy: '↑ 10.0%', mom: '↑ 5.5%' }
  ];

  // 生成渠道趋势数据的通用逻辑
  const generateChannelTrendDataByDates = (startStr: string, endStr: string, isContrast: boolean = false) => {
    const start = new Date(startStr);
    const end = new Date(endStr);
    const data = [];
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return [];
    let current = new Date(start);
    let safety = 0;
    while (current <= end && safety < 100) {
      safety++;
      const multiplier = isContrast ? 0.9 : 1.0;
      data.push({
        name: formatLabel(current, granularity),
        '自播': Math.floor((Math.random() * 500000 + 200000) * multiplier),
        '商品卡': Math.floor((Math.random() * 300000 + 100000) * multiplier),
        '合作': Math.floor((Math.random() * 200000 + 5000) * multiplier),
        '短视频': Math.floor((Math.random() * 150000 + 30000) * multiplier),
        '自营挂车': Math.floor((Math.random() * 100000 + 10000) * multiplier),
      });
      let next = new Date(current);
      if (granularity === '日') next.setDate(current.getDate() + 1);
      else if (granularity === '周') next.setDate(current.getDate() + 7);
      else if (granularity === '月') next.setMonth(current.getMonth() + 1);
      else if (granularity === '季') next.setMonth(current.getMonth() + 3);
      else if (granularity === '半年') next.setMonth(current.getMonth() + 6);
      else next.setFullYear(current.getFullYear() + 1);
      current = next;
    }
    return data;
  };

  const channelTrendData = useMemo(() => 
    generateChannelTrendDataByDates(startDate, endDate), 
  [startDate, endDate, granularity]);

  // 新增：对照期渠道趋势数据
  const channelContrastTrendData = useMemo(() => 
    generateChannelTrendDataByDates(contrastStartDate, contrastEndDate, true), 
  [contrastStartDate, contrastEndDate, granularity]);

  const costTrendData = useMemo(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const data = [];
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return [];
    let current = new Date(start);
    let safety = 0;
    while (current <= end && safety < 100) {
      safety++;
      const item: any = { name: formatLabel(current, granularity) };
      costItems.forEach(ci => {
        item[ci.label] = Math.floor(Math.random() * (ci.value / 5) + (ci.value / 10));
      });
      data.push(item);
      let next = new Date(current);
      if (granularity === '日') next.setDate(current.getDate() + 1);
      else if (granularity === '周') next.setDate(current.getDate() + 7);
      else if (granularity === '月') next.setMonth(current.getMonth() + 1);
      current = next;
    }
    return data;
  }, [startDate, endDate, granularity]);

  const customerTrendData = useMemo(() => {
    const data = [];
    const count = granularity === '日' ? 12 : granularity === '周' ? 8 : 6;
    for (let i = 1; i <= count; i++) {
      let label = '';
      if (granularity === '日') label = `01-${i.toString().padStart(2, '0')}`;
      else if (granularity === '周') label = `第${i}周`;
      else if (granularity === '月') label = `2026-0${i}`;
      else label = `阶段${i}`;
      data.push({
        name: label,
        '新客成交额': Math.floor(Math.random() * 600000 + 300000),
        '老客成交额': Math.floor(Math.random() * 300000 + 150000),
      });
    }
    return data;
  }, [granularity, startDate, endDate]);

  // 生产明细底层数据 (三级渠道)
  const customerChannelDetailRaw = useMemo(() => {
    const l1 = ['直播', '商品卡', '短视频'];
    const l2 = ['自然渠道', '付费渠道'];
    const l3Map: Record<string, string[]> = {
      '直播': ['个人主页&店铺&橱窗', '直播推荐', '短视频引流', '搜索', '抖音商城推荐', '其他'],
      '商品卡': ['购后页面', '商城推荐', '店铺页面', '搜索', '其他'],
      '短视频': ['搜索', '短视频推荐池', '其他']
    };

    const data: any[] = [];
    const dates = [formatLabel(new Date(startDate), granularity)];
    
    dates.forEach(date => {
      l1.forEach(level1 => {
        l2.forEach(level2 => {
          const l3s = l3Map[level1] || ['其他'];
          l3s.forEach(level3 => {
            const newGmv = Math.random() * 50000 + 10000;
            const oldGmv = Math.random() * 30000 + 5000;
            const newOrder = Math.floor(newGmv / 250);
            const oldOrder = Math.floor(oldGmv / 320);
            const imp = Math.floor((newGmv + oldGmv) * (Math.random() * 100 + 50));
            const click = Math.floor(imp * (Math.random() * 0.05 + 0.03));
            
            data.push({
              date, level1, level2, level3,
              newGmv, newOrder, newUser: Math.floor(newOrder * 0.9), impNew: imp * 0.6, clickNew: click * 0.6,
              oldGmv, oldOrder, oldUser: Math.floor(oldOrder * 0.85), impOld: imp * 0.4, clickOld: click * 0.4
            });
          });
        });
      });
    });
    return data;
  }, [startDate, granularity]);

  // 过滤明细数据，供图表和联动明细表使用
  const filteredDetailData = useMemo(() => {
    return customerChannelDetailRaw.filter(item => {
      const matchL2 = localLevel2 === '全部' || item.level2 === localLevel2;
      return matchL2;
    });
  }, [customerChannelDetailRaw, localLevel2]);

  // 专门用于图表的过滤数据
  const chartFilteredDetailData = useMemo(() => {
    return customerChannelDetailRaw.filter(item => {
      const matchL1 = chartLevel1 === '全部' || item.level1 === chartLevel1;
      const matchL2 = chartLevel2 === '全部' || item.level2 === chartLevel2;
      return matchL1 && matchL2;
    });
  }, [customerChannelDetailRaw, chartLevel1, chartLevel2]);

  // 计算联动后的汇总明细表数据
  const customerSummaryAnalysisRows = useMemo(() => {
    const availableChannels = ['直播', '短视频', '商品卡'];
    const rows: any[][] = [];
    
    const totalCurrentGmv = filteredDetailData.reduce((s, d) => s + (d.newGmv + d.oldGmv), 0);
    const totalCurrentImp = filteredDetailData.reduce((s, d) => s + (d.impNew + d.impOld), 0);
    const totalCurrentUser = filteredDetailData.reduce((s, d) => s + (d.newUser + d.oldUser), 0);
    const totalCurrentOrder = filteredDetailData.reduce((s, d) => s + (d.newOrder + d.oldOrder), 0);
    const totalCurrentClick = filteredDetailData.reduce((s, d) => s + (d.clickNew + d.clickOld), 0);

    availableChannels.forEach(ch => {
      const data = filteredDetailData.filter(d => d.level1 === ch);
      if (data.length === 0) return;

      const newGmv = data.reduce((s, d) => s + d.newGmv, 0);
      const oldGmv = data.reduce((s, d) => s + d.oldGmv, 0);
      const newUser = data.reduce((s, d) => s + d.newUser, 0);
      const oldUser = data.reduce((s, d) => s + d.oldUser, 0);
      const newOrder = data.reduce((s, d) => s + d.newOrder, 0);
      const oldOrder = data.reduce((s, d) => s + d.oldOrder, 0);
      const imp = data.reduce((s, d) => s + (d.impNew + d.impOld), 0);
      const click = data.reduce((s, d) => s + (d.clickNew + d.clickOld), 0);
      
      const totalChGmv = newGmv + oldGmv;

      const formatChRow = (type: string, gmv: number, user: number, order: number, ratio: string, impVal: number, clkVal: number, isSub?: boolean, rowSpanInfo?: any) => [
        rowSpanInfo,
        isSub ? <span className="bg-slate-100 px-2 py-0.5 rounded font-bold">{type}</span> : type,
        formatNumber(gmv),
        <span className={isSub ? "text-blue-700 font-black" : "text-slate-500 font-medium"}>{ratio}</span>,
        formatNumber(user),
        (gmv / (user || 1)).toFixed(2),
        formatNumber(order),
        formatNumber(impVal),
        formatNumber(clkVal),
        (clkVal / (impVal || 1) * 100).toFixed(2) + '%',
        (totalCurrentOrder / (totalCurrentClick || 1) * 100).toFixed(2) + '%',
        (totalCurrentGmv / (totalCurrentImp || 1) * 1000).toFixed(2)
      ];

      rows.push(formatChRow('新客', newGmv, newUser, newOrder, (newGmv / (totalChGmv || 1) * 100).toFixed(2) + '%', imp * 0.6, click * 0.6, false, { content: ch, rowSpan: 3 }));
      rows.push(formatChRow('老客', oldGmv, oldUser, oldOrder, (oldGmv / (totalChGmv || 1) * 100).toFixed(2) + '%', imp * 0.4, click * 0.4, false, { rowSpan: 0 }));
      rows.push(formatChRow('小计', totalChGmv, newUser + oldUser, newOrder + oldOrder, (totalChGmv / (totalCurrentGmv || 1) * 100).toFixed(2) + '%', imp, click, true, { rowSpan: 0 }));
    });

    if (rows.length > 0) {
      rows.push([
        { content: <span className="text-blue-600 font-black italic">筛选总计</span>, rowSpan: 1 },
        '-',
        <span className="font-bold">{formatNumber(totalCurrentGmv)}</span>,
        '100.00%',
        formatNumber(totalCurrentUser),
        (totalCurrentGmv / (totalCurrentUser || 1)).toFixed(2),
        formatNumber(totalCurrentOrder),
        formatNumber(totalCurrentImp),
        formatNumber(totalCurrentClick),
        (totalCurrentClick / (totalCurrentImp || 1) * 100).toFixed(2) + '%',
        (totalCurrentOrder / (totalCurrentClick || 1) * 100).toFixed(2) + '%',
        (totalCurrentGmv / (totalCurrentImp || 1) * 1000).toFixed(2)
      ]);
    }

    return rows;
  }, [filteredDetailData]);

  const detailChartData = useMemo(() => {
    const aggr: Record<string, { name: string, '新客成交金额': number, '老客成交金额': number }> = {};
    chartFilteredDetailData.forEach(item => {
      const key = item.level3;
      if (!aggr[key]) aggr[key] = { name: key, '新客成交金额': 0, '老客成交金额': 0 };
      aggr[key]['新客成交金额'] += item.newGmv;
      aggr[key]['老客成交金额'] += item.oldGmv;
    });
    return Object.values(aggr).sort((a, b) => (b['新客成交金额'] + b['老客成交金额']) - (a['新客成交金额'] + a['老客成交金额']));
  }, [chartFilteredDetailData]);

  const platformSalesHeaders = [
    '平台', '渠道', '载体', 'GMV目标', 'GMV实际', 'GMV完成率', 'GSV目标', 'GSV实际', 'GSV完成率', '消耗', 'GSV-ROI', 'ROI目标', 'ROI-完成率', '退货率', '渠道GSV占比'
  ];

  const generateSalesAnalysisData = () => {
    const calcRate = (act: number, target: number) => target > 0 ? (act / target * 100).toFixed(2) + '%' : '-';
    const calcROI = (act: number, cost: number) => cost > 0 ? (act / cost).toFixed(2) : '-';
    
    const selfLive = { gmvT: 1800000, gmvA: 1720000, gsvT: 1800000, gsvA: 1540000, cost: 380000, roiT: 4.5 };
    const selfCard = { gmvT: 1000000, gmvA: 1050000, gsvT: 1000000, gsvA: 920000, cost: 120000, roiT: 6.0 };
    const selfVid = { gmvT: 500000, gmvA: 480000, gsvT: 500000, gsvA: 410000, cost: 110000, roiT: 4.0 };
    const selfOther = { gmvT: 80000, gmvA: 75000, gsvT: 80000, gsvA: 62000, cost: 15000, roiT: 3.5 };
    const selfCart = { gmvT: 350000, gmvA: 345000, gsvT: 350000, gsvA: 295000, cost: 45000, roiT: 5.5 };
    const coopBroad = { gmvT: 3000000, gmvA: 3450000, gsvT: 3000000, gsvA: 3200000, cost: 950000, roiT: 3.5 };

    const selfSub = {
      gmvT: selfLive.gmvT + selfCard.gmvT + selfVid.gmvT + selfOther.gmvT + selfCart.gmvT,
      gmvA: selfLive.gmvA + selfCard.gmvA + selfVid.gmvA + selfOther.gmvA + selfCart.gmvA,
      gsvT: selfLive.gsvT + selfCard.gsvT + selfVid.gsvT + selfOther.gsvT + selfCart.gsvT,
      gsvA: selfLive.gsvA + selfCard.gsvA + selfVid.gsvA + selfOther.gsvA + selfCart.gsvA,
      cost: selfLive.cost + selfCard.cost + selfVid.cost + selfOther.cost + selfCart.cost,
      roiT: 5.2
    };

    const coopSub = { ...coopBroad };

    const total = {
      gmvT: selfSub.gmvT + coopSub.gmvT,
      gmvA: selfSub.gmvA + coopSub.gmvA,
      gsvT: selfSub.gsvT + coopSub.gsvT,
      gsvA: selfSub.gsvA + coopSub.gsvA,
      cost: selfSub.cost + coopSub.cost,
      roiT: 4.4
    };

    const formatRow = (plt: any, ch: any, carrier: any, d: any, isSub?: boolean, channelTotalGsv?: number) => [
      plt, ch, carrier,
      formatNumber(d.gmvT), formatNumber(d.gmvA), <span className="text-blue-600 font-bold">{calcRate(d.gmvA, d.gmvT)}</span>,
      formatNumber(d.gsvT), formatNumber(d.gsvA), <span className="text-blue-600 font-bold">{calcRate(d.gsvA, d.gsvT)}</span>,
      formatNumber(d.cost), <span className="font-bold">{calcROI(d.gsvA, d.cost)}</span>,
      d.roiT.toFixed(2), <span className="text-emerald-600 font-bold">{calcRate(parseFloat(calcROI(d.gsvA, d.cost)), d.roiT)}</span>,
      <span className="text-rose-500 font-medium">{( (d.gmvA - d.gsvA) / d.gmvA * 100 ).toFixed(2)}%</span>,
      (!isSub && channelTotalGsv && (typeof ch === 'string' ? ch === '自营' : ch.content === '自营')) ? <span className="font-medium">{(d.gsvA / channelTotalGsv * 100).toFixed(2)}%</span> : '-'
    ];

    return [
      formatRow({ content: '抖音', rowSpan: 8 }, { content: '自营', rowSpan: 5 }, '直播', selfLive, false, selfSub.gsvA),
      formatRow({ rowSpan: 0 }, { rowSpan: 0 }, '商品卡', selfCard, false, selfSub.gsvA),
      formatRow({ rowSpan: 0 }, { rowSpan: 0 }, '短视频', selfVid, false, selfSub.gsvA),
      formatRow({ rowSpan: 0 }, { rowSpan: 0 }, '其他', selfOther, false, selfSub.gsvA),
      formatRow({ rowSpan: 0 }, { rowSpan: 0 }, '挂车', selfCart, false, selfSub.gsvA),
      formatRow({ rowSpan: 0 }, '自营小计', '-', selfSub, true),
      formatRow({ rowSpan: 0 }, { content: '合作', rowSpan: 1 }, '达播', coopBroad, false, coopSub.gsvA),
      formatRow({ rowSpan: 0 }, '合作小计', '-', coopSub, true),
      formatRow({ content: '总计', rowSpan: 1 }, { content: '-', rowSpan: 1 }, '-', total, true)
    ];
  };

  const platformSalesRows = useMemo(() => generateSalesAnalysisData(), []);

  const generateExpenseAnalysisData = (targetTab: '自营' | '达播') => {
    const formatPercent = (v: number) => v.toFixed(2) + '%';
    const renderTrend = (val: number, isPercent?: boolean) => {
      const isUp = val > 0;
      const displayVal = Math.abs(val).toFixed(2) + (isPercent ? '%' : '');
      return <span className={isUp ? 'text-rose-500 font-medium' : 'text-emerald-500 font-medium'}>{isUp ? '↑' : '↘'} {displayVal}</span>;
    };

    const createRow = (ch: string, type: string, sub: string, est: number, act: number, estR: number, actR: number) => [
      ch, type, sub, formatNumber(est), formatNumber(act),
      <span className="text-blue-600 font-bold">{(act / est * 100).toFixed(2)}%</span>,
      formatPercent(estR), formatPercent(actR),
      renderTrend(Math.random() * 5 - 2, true),
      renderTrend(Math.random() * 0.5 - 0.2, true)
    ];

    const allRows = [
      [<span className="text-blue-600 font-black">总计</span>, '-', '-', formatNumber(2728000), formatNumber(2719100), <span className="text-blue-600 font-bold">99.67%</span>, '100.00%', '100.00%', '-', '-'],
      createRow('自营', '千川消耗', '直播间1号', 150000, 145000, 5.15, 4.98),
      createRow('自营', '千川消耗', '直播间2号', 120000, 118000, 4.12, 4.05),
      createRow('自营', '千川消耗', '直播间3号', 80000, 82000, 2.75, 2.82),
      createRow('自营', '线上市佣金', '自营挂车', 85000, 82400, 2.92, 2.83),
      createRow('自营', '素材机构合作费用', '火聚', 45000, 42000, 1.55, 1.44),
      createRow('自营', '素材机构合作费用', '香蕉快拍', 35000, 38000, 1.20, 1.31),
      createRow('自营', 'KOC费用', '香蕉KOC', 25000, 22000, 0.86, 0.76),
      createRow('自营', '销售费用', '达人进播费用', 150000, 155000, 5.15, 5.33),
      createRow('自营', '销售费用', '达人进播线下佣金', 50000, 48000, 1.72, 1.65),
      createRow('自营', '直播间费用', '直播间物料+礼品', 30000, 32000, 1.03, 1.10),
      createRow('自营', '直播间人工费用', '兼职主播/场控', 120000, 125000, 4.12, 4.30),
      createRow('自营', '素材费用', '新品拍摄费用分摊', 45000, 44000, 1.55, 1.51),
      createRow('自营', '广告投流', '联合推广', 100000, 95000, 3.44, 3.27),
      createRow('自营', '其他', '-', 20000, 18500, 0.69, 0.64),
      createRow('达播', '坑位费', '张雨绮', 500000, 500000, 17.20, 17.18),
      createRow('达播', '坑位费', '大四月', 150000, 150000, 5.16, 5.16),
      createRow('达播', '坑位费', '其他尾部达人', 100000, 95000, 3.44, 3.26),
      createRow('达播', '线上佣金', '-', 845000, 850000, 29.07, 29.21),
      createRow('达播', '线下佣金', '-', 0, 0, 0, 0),
      createRow('达播', '商务差旅费', '-', 15000, 18500, 0.52, 0.64),
      createRow('达播', '达人拜访餐旅费', '-', 8000, 9200, 0.28, 0.32),
      createRow('达播', '其他', '-', 5000, 4500, 0.17, 0.15)
    ];

    // 应用Tab筛选
    return allRows.filter(row => {
      const cell = row[0];
      const channelText = typeof cell === 'string' ? cell : (React.isValidElement(cell) ? (cell as any).props.children : '');
      if (channelText === '总计') return true;
      return channelText === targetTab;
    });
  };

  const expenseAnalysisRows = useMemo(() => generateExpenseAnalysisData(expenseTableTab), [expenseTableTab]);

  // 达人带货原始数据 (保证筛选后数值一致)
  const influencerRawData = useMemo(() => {
    const influencers = [
      '张雨绮', '衣哥', '我是张凯毅', '搭搭', '陈思', '李佳琦', '董宇辉', '广东夫妇', '贾乃亮', '小杨哥', 
      '骆王宇', '程十安', '潘雨润', '胜仔', '痞幼', '豆豆_Babe', '陈赫', '东方甄选', '朱梓骁', '涂磊'
    ];
    return influencers.map(name => {
      const newGmv = Math.random() * 500000 + 100000;
      const oldGmv = Math.random() * 300000 + 50000;
      const newUser = Math.floor(newGmv / (Math.random() * 100 + 200));
      const oldUser = Math.floor(oldGmv / (Math.random() * 150 + 250));
      return {
        name,
        newGmv,
        newUser,
        newAov: newGmv / (newUser || 1),
        oldGmv,
        oldUser,
        oldAov: oldGmv / (oldUser || 1),
        totalGmv: newGmv + oldGmv
      };
    });
  }, []);

  const influencerDetailRows = useMemo(() => {
    const filtered = influencerRawData
      .filter(d => selectedInfluencerNames.includes('全部') || selectedInfluencerNames.includes(d.name))
      .sort((a, b) => b.totalGmv - a.totalGmv);

    const sumNewGmv = filtered.reduce((s, d) => s + d.newGmv, 0);
    const sumNewUser = filtered.reduce((s, d) => s + d.newUser, 0);
    const sumOldGmv = filtered.reduce((s, d) => s + d.oldGmv, 0);
    const sumOldUser = filtered.reduce((s, d) => s + d.oldUser, 0);

    const totalRow = [
      <span className="text-blue-600 font-black">总计</span>,
      formatNumber(sumNewGmv),
      formatNumber(sumNewUser),
      (sumNewGmv / (sumNewUser || 1)).toFixed(2),
      formatNumber(sumOldGmv),
      formatNumber(sumOldUser),
      (sumOldGmv / (sumOldUser || 1)).toFixed(2)
    ];

    const dataRows = filtered.map(d => [
      <span className="font-bold text-slate-800">{d.name}</span>,
      formatNumber(d.newGmv),
      formatNumber(d.newUser),
      d.newAov.toFixed(2),
      formatNumber(d.oldGmv),
      formatNumber(d.oldUser),
      d.oldAov.toFixed(2)
    ]);

    return [totalRow, ...dataRows];
  }, [influencerRawData, selectedInfluencerNames]);

  return (
    <div className="space-y-6 pb-12">
      <FilterBar>
        <SegmentedControl label="时间粒度" options={['日', '周', '月', '季', '半年', '年']} value={granularity} onChange={setGranularity} />
        
        {/* 对比时间筛选器整合 */}
        <div className="flex flex-col space-y-2 border-r border-slate-100 pr-5">
          <div className="flex items-center space-x-2">
            <label className="text-[11px] font-bold text-slate-500 w-16">时间范围</label>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden h-7 shadow-sm">
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="px-2 py-1 text-[10px] font-bold text-slate-700 outline-none border-none w-28 bg-transparent cursor-pointer" />
              <span className="text-slate-300 px-1">-</span>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="px-2 py-1 text-[10px] font-bold text-slate-700 outline-none border-none w-28 bg-transparent cursor-pointer" />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-[11px] font-bold text-blue-500 w-16">对比范围</label>
            <div className="flex items-center bg-white border border-blue-100 rounded-lg overflow-hidden h-7 shadow-sm ring-1 ring-blue-50">
              <input type="date" value={contrastStartDate} onChange={(e) => setContrastStartDate(e.target.value)} className="px-2 py-1 text-[10px] font-bold text-blue-700 outline-none border-none w-28 bg-transparent cursor-pointer" />
              <span className="text-blue-300 px-1">-</span>
              <input type="date" value={contrastEndDate} onChange={(e) => setContrastEndDate(e.target.value)} className="px-2 py-1 text-[10px] font-bold text-blue-700 outline-none border-none w-28 bg-transparent cursor-pointer" />
            </div>
          </div>
        </div>

        <Select label="品牌" value={filter.brand} options={BRANDS} onChange={handleBrandChange} />
        <Select label="店铺名称" value={filter.store} options={OVERVIEW_STORES[filter.brand] || ['全部店铺']} onChange={v => setFilter({...filter, store: v})} />
        <Select label="合作方式" value={filter.mode} options={['全部', '自营', '合作']} onChange={handleModeChange} />
        <Select label="渠道" value={filter.channel} options={modeToChannels[filter.mode]} onChange={v => setFilter({...filter, channel: v})} />
      </FilterBar>

      <Section title="核心销售指标看板" icon={<Activity className="w-4 h-4 text-blue-500" />}>
        <div className="space-y-6">
          <div className="flex items-center mb-4 overflow-hidden py-1">
            <div className="flex w-full bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
               {[
                 { id: 'GMV分析', icon: <ShoppingCart size={14} className="mr-1.5" /> },
                 { id: 'GSV分析', icon: <BarChart4 size={14} className="mr-1.5" /> },
                 { id: '销售分析', icon: <BarChart3 size={14} className="mr-1.5" /> },
                 { id: '流量分析', icon: <Zap size={14} className="mr-1.5" /> },
                 { id: '千川消耗', icon: <TrendingUp size={14} className="mr-1.5" /> },
                 { id: '整体消耗', icon: <Wallet size={14} className="mr-1.5" /> }
               ].map((item) => (
                 <button 
                  key={item.id}
                  onClick={() => {
                    setActiveMetricCategory(item.id);
                    setActiveMetric(metricGroups[item.id][0].label);
                  }}
                  className={`flex-1 flex items-center justify-center px-2 py-2 text-[13px] font-bold rounded-lg transition-all whitespace-nowrap ${activeMetricCategory === item.id ? 'bg-white text-blue-600 shadow-md ring-1 ring-slate-200' : 'text-slate-500 hover:text-slate-700'}`}
                 >
                   {item.icon}
                   {item.id}
                 </button>
               ))}
            </div>
          </div>

          <div className={`grid gap-4 w-full ${gridLayoutMap[activeMetricCategory] || 'grid-cols-4'}`}>
            {metricGroups[activeMetricCategory].map((m, i) => (
              <div 
                key={i} 
                onClick={() => setActiveMetric(m.label)}
                className={`cursor-pointer transition-all duration-200 rounded-xl min-w-0 ${activeMetric === m.label ? 'ring-2 ring-blue-500 ring-offset-2 scale-[1.01] shadow-md z-10' : ''}`}
              >
                <MetricCard {...m} labelColorClass={activeMetric === m.label ? 'text-blue-600 font-bold' : m.labelColorClass} />
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-sm font-bold text-slate-700 flex items-center">
                <LineChart className="w-4 h-4 mr-2 text-blue-500" />
                {activeMetric} 趋势变化分析图
              </h3>
              <div className="text-[11px] text-slate-400 font-bold bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                提示：点击上方卡片可切换趋势维度
              </div>
            </div>
            <div className="flex-1 h-[310px]">
              <TrendChart data={trendData} keys={[activeMetric]} />
            </div>
          </div>
        </div>
      </Section>

      <Section title="渠道销售分析" icon={<PieIcon className="w-4 h-4 text-blue-500" />}>
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center">
              <div className="w-1.5 h-4 bg-blue-600 rounded-full mr-2"></div>
              <span className="text-[13px] font-bold text-slate-700">渠道载体销售达成明细表</span>
            </div>
            <Table 
              headers={platformSalesHeaders} 
              rows={platformSalesRows} 
              pageSize={10} 
              stickyCount={3} 
              columnWidths={[80, 80, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 120]}
            />
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center space-x-3 border-b border-slate-50 pb-4">
              <span className="text-[13px] font-bold text-slate-600">分析指标:</span>
              <select 
                value={selectedChannelMetric} 
                onChange={(e) => setSelectedChannelMetric(e.target.value)} 
                className="bg-slate-50 border border-slate-200 text-blue-600 text-[13px] font-bold rounded-lg px-3 py-1.5 outline-none cursor-pointer focus:ring-1 focus:ring-blue-500"
              >
                {['GMV', 'GSV', '成交人数', '成交订单数', '转化率', '退款金额', 'ROI'].map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
              <div className="xl:col-span-6 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-[13px] font-bold text-slate-700">{selectedChannelMetric} 各渠道当期趋势贡献 (绝对值)</h4>
                  <div className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100 italic">
                    当期: {startDate} ~ {endDate}
                  </div>
                </div>
                <div className="h-[380px] w-full bg-slate-50/20 rounded-xl p-6 border border-slate-100">
                  <StackedBarChart data={channelTrendData} keys={['自播', '商品卡', '合作', '短视频', '自营挂车']} />
                </div>
              </div>

              <div className="xl:col-span-6 space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-[13px] font-bold text-slate-700">{selectedChannelMetric} 各渠道对照期趋势贡献 (绝对值)</h4>
                  <div className="text-[10px] text-slate-400 bg-slate-50 px-2 py-0.5 rounded border border-slate-100 italic">
                    对照期: {contrastStartDate} ~ {contrastEndDate}
                  </div>
                </div>
                <div className="h-[380px] w-full bg-slate-50/20 rounded-xl p-6 border border-slate-100">
                  <StackedBarChart data={channelContrastTrendData} keys={['自播', '商品卡', '合作', '短视频', '自营挂车']} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="费用分析" icon={<TrendingUp className="w-4 h-4 text-emerald-500" />}>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <MetricCard label="GMV费比" value="11.2%" labelColorClass="text-rose-600 font-bold" mom="↘ 0.3%" yoy="↑ 0.5%" />
            <MetricCard label="GSV费比" value="13.5%" labelColorClass="text-rose-600 font-bold" mom="↘ 0.2%" yoy="↑ 0.7%" />
            <MetricCard 
              label="自营费用" 
              value={1091900} 
              labelColorClass="text-blue-600 font-bold" 
              secondaryMetrics={[{ label: '自营占比', value: '40.16%', colorClass: 'text-blue-600' }]} 
              mom="↑ 5.2%" 
            />
            <MetricCard 
              label="达播费用" 
              value={1627200} 
              labelColorClass="text-indigo-600 font-bold" 
              secondaryMetrics={[{ label: '达播占比', value: '59.84%', colorClass: 'text-indigo-600' }]} 
              mom="↑ 10.1%" 
            />
            <MetricCard 
              label="运营总费用" 
              value={2719100} 
              labelColorClass="text-emerald-600 font-bold" 
              secondaryMetrics={[{ label: '千川消耗', value: 345000 }, { label: '团长服务费', value: 124000 }]} 
              mom="↑ 8.2%" 
            />
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1 border-b-2 border-blue-500 pb-2">
                <List className="w-4 h-4 text-blue-500" />
                <h3 className="text-sm font-black text-slate-800">费用项支出构成明细分析</h3>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
                {[
                  { id: '自营', label: '自营费用项支出构成分析' },
                  { id: '达播', label: '达播费用项支出构成分析' }
                ].map(tab => (
                  <button 
                    key={tab.id}
                    onClick={() => setExpenseTableTab(tab.id as any)}
                    className={`px-6 py-1.5 text-[12px] font-bold rounded-lg transition-all ${expenseTableTab === tab.id ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="w-full animate-in fade-in duration-300">
              <Table 
                headers={['渠道', '类型', '细分', '预估费用', '实际费用', '费用花费进度', '预估费用占比', '实际费用占比', '实际费用环比', '实际费用占比环比']} 
                rows={expenseAnalysisRows} 
                pageSize={6} 
                stickyCount={3}
                columnWidths={[80, 140, 140, 110, 110, 110, 110, 110, 110, 130]}
              />
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1 border-b-2 border-emerald-500 pb-2">
                <BarChart3 className="w-4 h-4 text-emerald-500" />
                <h3 className="text-sm font-black text-slate-800">费用趋势综合分析</h3>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
                {[
                  { id: '线图趋势', label: '各项运营费用趋势图分析' },
                  { id: '堆积分布', label: '运营费用堆积图分析' }
                ].map(tab => (
                  <button 
                    key={tab.id}
                    onClick={() => setExpenseChartTab(tab.id as any)}
                    className={`px-6 py-1.5 text-[12px] font-bold rounded-lg transition-all ${expenseChartTab === tab.id ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="h-[400px] animate-in fade-in duration-500">
              {expenseChartTab === '线图趋势' ? (
                <TrendChart 
                  data={costTrendData} 
                  keys={costItems.map(ci => ci.label)} 
                  showLabels={false}
                />
              ) : (
                <StackedBarChart 
                  data={costTrendData} 
                  keys={costItems.map(ci => ci.label)} 
                />
              )}
            </div>
          </div>
        </div>
      </Section>

      <Section title="新老客成交占比分析" icon={<Users2 className="w-4 h-4 text-purple-500" />}>
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h5 className="text-[14px] font-bold text-slate-700 flex items-center">
                 <BarChart4 className="w-4 h-4 mr-2 text-purple-500" />
                 <span>新老客成交对比汇总指标卡</span>
              </h5>
              <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
                {['总计', '新客', '老客'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveCustomerTab(tab as any)}
                    className={`px-6 py-1 text-[12px] font-bold rounded-lg transition-all ${activeCustomerTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="space-y-6 min-h-[140px] animate-in fade-in duration-300">
              {activeCustomerTab === '总计' && (
                <div className="grid grid-cols-6 gap-3">
                  <MetricCard label="总体-成交金额" value={8472500} yoy="↑ 9.2%" mom="↑ 7.8%" labelColorClass="text-slate-900" />
                  <MetricCard label="总体-成交占比" value="100%" yoy="-" mom="-" labelColorClass="text-slate-900" />
                  <MetricCard label="总体-成交人数" value={26790} yoy="↑ 5.5%" mom="↑ 5.8%" labelColorClass="text-slate-900" />
                  <MetricCard label="总体-客单价" value={316} yoy="↑ 2.1%" mom="↑ 1.9%" labelColorClass="text-slate-900" />
                  <MetricCard label="总体-成交订单数" value={32000} yoy="↑ 4.8%" mom="↑ 5.2%" labelColorClass="text-slate-900" />
                  <MetricCard label="总体-订单价" value={264} yoy="↑ 1.4%" mom="↑ 1.8%" labelColorClass="text-slate-900" />
                </div>
              )}

              {activeCustomerTab === '新客' && (
                <div className="grid grid-cols-6 gap-3">
                  <MetricCard label="新客-成交金额" value={5507150} yoy="↑ 9.5%" mom="↑ 7.2%" labelColorClass="text-blue-600" />
                  <MetricCard label="新客-成交占比" value="65.0%" yoy="↑ 2.1%" mom="↘ 1.2%" labelColorClass="text-blue-600" />
                  <MetricCard label="新客-成交人数" value={18540} yoy="↑ 6.8%" mom="↑ 5.4%" labelColorClass="text-blue-600" />
                  <MetricCard label="新客-客单价" value={297} yoy="↑ 3.2%" mom="↑ 1.8%" labelColorClass="text-blue-600" />
                  <MetricCard label="新客-成交订单数" value={22150} yoy="↑ 5.5%" mom="↑ 4.2%" labelColorClass="text-blue-600" />
                  <MetricCard label="新客-订单价" value={248} yoy="↑ 1.5%" mom="↑ 2.1%" labelColorClass="text-blue-600" />
                </div>
              )}

              {activeCustomerTab === '老客' && (
                <div className="grid grid-cols-6 gap-3">
                  <MetricCard label="老客-成交金额" value={2965350} yoy="↑ 7.2%" mom="↑ 8.5%" labelColorClass="text-orange-600" />
                  <MetricCard label="老客-成交占比" value="35.0%" yoy="↘ 2.1%" mom="↑ 1.2%" labelColorClass="text-orange-600" />
                  <MetricCard label="老客-成交人数" value={8250} yoy="↑ 4.2%" mom="↑ 6.1%" labelColorClass="text-orange-600" />
                  <MetricCard label="老客-客单价" value={359} yoy="↑ 2.8%" mom="↑ 2.2%" labelColorClass="text-orange-600" />
                  <MetricCard label="老客-成交订单数" value={9850} yoy="↑ 6.4%" mom="↑ 7.5%" labelColorClass="text-orange-600" />
                  <MetricCard label="老客-订单价" value={301} yoy="↑ 1.2%" mom="↑ 1.5%" labelColorClass="text-orange-600" />
                </div>
              )}
            </div>
            <div className="mt-4 text-[10px] text-slate-400 font-normal italic">* 展示选定周期内的核心对比指标</div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
            <h5 className="text-[13px] font-bold text-slate-700 mb-6 flex items-center">
              <BarChart3 className="w-4 h-4 mr-2 text-purple-500" />
              新老客成交趋势分析
            </h5>
            <div className="h-[300px]">
              <StackedBarChart data={customerTrendData} keys={['新客成交额', '老客成交额']} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-2">
              <div className="flex items-center space-x-2">
                <BarChart4 className="w-4 h-4 text-purple-600" />
                <h4 className="text-[13px] font-bold text-slate-700">自营成交渠道新老客成交对比明细</h4>
              </div>
              <div className="flex items-center space-x-6 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100 shadow-inner">
                <Select 
                  label="二级渠道" 
                  value={localLevel2} 
                  options={['全部', '自然渠道', '付费渠道']} 
                  onChange={setLocalLevel2} 
                />
              </div>
            </div>
            <div className="overflow-hidden">
              <Table 
                headers={['渠道', '类型', '成交金额', '成交金额占比(内部分布)', '成交人数', '客单价', '成交订单数', '商品曝光PV', '商品点击PV', '商品曝光点击率', '点击支付转化率', '商品千次曝光平均成交金额']} 
                rows={customerSummaryAnalysisRows} 
                pageSize={12}
                stickyCount={2}
                columnWidths={[80, 80, 110, 140, 90, 80, 100, 110, 110, 110, 110, 140]}
              />
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[480px]">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
              <h5 className="text-[12px] font-bold text-slate-600 flex items-center">
                <BarChart3 className="w-4 h-4 mr-2 text-purple-500" /> 
                自营三级渠道新老客成交对比
              </h5>
              <div className="flex items-center space-x-4 bg-slate-50 px-4 py-1.5 rounded-xl border border-slate-100 shadow-inner">
                <Select 
                  label="一级渠道" 
                  value={chartLevel1} 
                  options={['全部', '直播', '短视频', '商品卡']} 
                  onChange={setChartLevel1} 
                />
                <div className="w-px h-4 bg-slate-200 mx-2"></div>
                <Select 
                  label="二级渠道" 
                  value={chartLevel2} 
                  options={['全部', '自然渠道', '付费渠道']} 
                  onChange={setChartLevel2} 
                />
              </div>
            </div>
            <div className="h-[380px]">
              <ResponsiveContainer width="100%" height="100%">
                <ReBarChart
                  data={detailChartData}
                  margin={{ top: 5, right: 10, left: 10, bottom: 60 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    fontSize={10} 
                    axisLine={false} 
                    tickLine={false} 
                    interval={0}
                    angle={-30}
                    textAnchor="end"
                  />
                  <YAxis 
                    fontSize={10} 
                    axisLine={false} 
                    tickLine={false} 
                    tickFormatter={(v) => formatNumber(v)} 
                  />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }} 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    formatter={(v: any) => formatNumber(v)}
                  />
                  <Legend verticalAlign="top" align="right" height={36} iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} />
                  <Bar dataKey="新客成交金额" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={12} />
                  <Bar dataKey="老客成交金额" fill="#f59e0b" radius={[4, 4, 0, 0]} barSize={12} />
                </ReBarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <Section title="带货成交渠道分析" icon={<Award className="w-4 h-4 text-indigo-500" />}>
            <div className="space-y-8">
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                <MetricCard 
                  label="新客-成交金额" 
                  value={4258100} 
                  yoy="↑ 12.5%" mom="↑ 8.2%" 
                  labelColorClass="text-blue-600"
                  secondaryMetrics={[{ label: '新客销售占比', value: '62.4%', colorClass: 'text-blue-600' }]} 
                />
                <MetricCard 
                  label="新客-成交人数" 
                  value={18540} 
                  yoy="↑ 6.8%" mom="↑ 5.4%" 
                  labelColorClass="text-blue-600"
                  secondaryMetrics={[{ label: '新客人数占比', value: '58.2%', colorClass: 'text-blue-600' }]} 
                />
                <MetricCard 
                  label="新客-客单价" 
                  value={229.67} 
                  yoy="↑ 3.2%" mom="↑ 1.8%" 
                  labelColorClass="text-blue-600"
                  secondaryMetrics={[{ label: '新客客单对比', value: '较老客 -24%', colorClass: 'text-slate-400' }]} 
                />
                <MetricCard 
                  label="老客-成交金额" 
                  value={2564400} 
                  yoy="↑ 9.2%" mom="↑ 6.1%" 
                  labelColorClass="text-slate-700"
                  secondaryMetrics={[{ label: '老客销售占比', value: '37.6%', colorClass: 'text-slate-600' }]} 
                />
                <MetricCard 
                  label="老客-成交人数" 
                  value={8450} 
                  yoy="↑ 4.2%" mom="↑ 3.8%" 
                  labelColorClass="text-slate-700"
                  secondaryMetrics={[{ label: '老客人数占比', value: '41.8%', colorClass: 'text-slate-600' }]} 
                />
                <MetricCard 
                  label="老客-客单价" 
                  value={303.48} 
                  yoy="↑ 2.8%" mom="↑ 2.2%" 
                  labelColorClass="text-slate-700"
                  secondaryMetrics={[{ label: '老客销售占比', value: '37.6%', colorClass: 'text-slate-600' }]} 
                />
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <List className="w-4 h-4 text-indigo-600" />
                    <h4 className="text-[13px] font-bold text-slate-700">达人带货渠道成交分析 (按成交总额降序)</h4>
                  </div>
                  <SearchableMultiSelect 
                    label="账号名称" 
                    selectedValues={selectedInfluencerNames} 
                    options={['全部', ...influencerRawData.map(d => d.name)]} 
                    onChange={setSelectedInfluencerNames} 
                    placeholder="输入达人昵称搜索..."
                  />
                </div>
                <div className="overflow-hidden">
                  <Table 
                    headers={['账号名称', '新客-成交金额', '新客-成交人数', '新客-客单价', '老客-成交金额', '老客-成交人数', '老客-客单价']} 
                    rows={influencerDetailRows} 
                    pageSize={6} 
                    stickyCount={1}
                    columnWidths={[160, 140, 120, 110, 140, 120, 110]}
                  />
                </div>
              </div>
            </div>
          </Section>
        </div>
      </Section>
    </div>
  );
};

export default DouyinOverview;
