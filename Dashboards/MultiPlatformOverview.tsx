import React, { useState, useMemo } from 'react';
import { MetricCard, FilterBar, Select, Table, Section, SegmentedControl, formatNumber, MultiSelect, SearchableMultiSelect } from '../components/SharedUI';
// Fix: Added COLORS to imports from Charts
import { TrendChart, DistributionChart, SimpleBarChart, HorizontalBarChart, COLORS } from '../components/Charts';
import { BRANDS } from '../constants';
import { 
  BarChart3, 
  TrendingUp, 
  ShoppingCart, 
  DollarSign, 
  PieChart, 
  Eye, 
  EyeOff,
  Layers,
  Activity,
  Box,
  Target,
  BarChart4,
  ChartArea,
  LineChart,
  ListOrdered,
  ArrowLeft,
  Filter,
  Package,
  Calendar,
  LayoutDashboard,
  ClipboardList,
  Settings2,
  TableProperties,
  PieChart as PieChartIcon
} from 'lucide-react';

const MultiPlatformOverview: React.FC = () => {
  // --- 1. 全局及基础状态 ---
  const [activeMainTab, setActiveMainTab] = useState<'overview' | 'product' | 'detail'>('overview');
  const [granularity, setGranularity] = useState('月');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-12-31');
  const [brand, setBrand] = useState('红之');
  const [platform, setPlatform] = useState('京东');
  const [channels, setChannels] = useState(['全部']);
  const [showProfitData, setShowProfitData] = useState(true);

  // --- 2. 产品分析模块专用状态 ---
  const [selectedCategories, setSelectedCategories] = useState(['全部']);
  const [selectedProducts, setSelectedProducts] = useState(['全部']);
  
  // 排行榜局部筛选器状态
  const [rankingCategories, setRankingCategories] = useState(['全部']);
  const [rankingProducts, setRankingProducts] = useState(['全部']);
  const [rankingLinks, setRankingLinks] = useState(['全部']);
  const [rankingDimension, setRankingDimension] = useState('产品');

  // 各子板块局部 Tab 状态
  const [activeProdSummaryMetric, setActiveProdSummaryMetric] = useState('GMV');
  const [activeContribMetric, setActiveContribMetric] = useState('GMV');
  const [activeRankingMetric, setActiveRankingMetric] = useState('GMV');
  const [activeCompareMetric, setActiveCompareMetric] = useState('GMV');
  const [activeTrendCompareMetric, setActiveTrendCompareMetric] = useState('GMV');

  // 销售目标、核心指标、利润指标的 Tab 状态
  const [activeGoalTrendTab, setActiveGoalTrendTab] = useState('GMV');
  const [showCompletionTrend, setShowCompletionTrend] = useState(true);
  const [activeSalesMetric, setActiveSalesMetric] = useState('成交商品件数');
  const [activeProfitTrendTab, setActiveProfitTrendTab] = useState('利润');

  // 下钻状态管理: 改为数组以支持多级下钻 (Category -> Product -> Link)
  const [drillDownPath, setDrillDownPath] = useState<string[]>([]);

  // --- 3. 业务成交明细专用状态 ---
  const [detailCategories, setDetailCategories] = useState(['全部']);
  const [detailProducts, setDetailProducts] = useState(['全部']);
  const [detailLinks, setDetailLinks] = useState(['全部']);
  
  // 维度与指标多选筛选
  const dimensionOptions = ['时间', '平台', '渠道', '品类', '产品', '商品链接'];
  // 修改：去掉“退款金额”选项
  const metricOptions = ['GMV', 'GSV', '成交商品件数', '客单价', '访客数', '转化率', '订单数', '投入费用', '推广费用使用进度', '费比', '利润'];
  
  const [selectedTableDimensions, setSelectedTableDimensions] = useState(['时间', '平台', '渠道', '品类', '产品', '商品链接']);
  // 修改：默认去掉“退款金额”
  const [selectedTableMetrics, setSelectedTableMetrics] = useState(['GMV', 'GSV', '成交商品件数', '客单价', '访客数', '转化率', '订单数', '利润']);

  // --- 4. 维度选项配置 ---
  const platformOptions = ['京东', '拼多多', '小红书'];
  const categoryOptions = ['全部', '洁面', '卸妆', '面膜', '精华', '眼霜'];
  const productOptions = ['全部', '不纠结卸妆油', '白嘟嘟卸妆膏', '清洁泥膜', '洁面CP', '法老眼霜', '刺山柑面膜'];
  const linkOptions = ['全部', 'L_3705489880', 'L_3705489881', 'L_3705489882', 'L_3705489883', 'L_3705489884'];
  const rankingDimensionOptions = ['品类', '产品', '商品链接'];

  const getChannelOptions = useMemo(() => {
    const options = ['全部'];
    if (platform === '京东') options.push('京东-自营', '京东-POP');
    if (platform === '拼多多') {
      if (brand === '红之') options.push('拼多多-红之店', '拼多多-美妆店', '拼多多-个护店');
      else options.push('拼多多-TUCO官方旗舰店');
    }
    if (platform === '小红书') options.push('小红书-自营', '小红书-达播');
    return options;
  }, [platform, brand]);

  // --- 5. 指标与数据逻辑 ---
  // 修改：在产品指标分析页签下，仅针对“品类指标汇总对比”及“趋势对比”，将“投入费用”改为“推广费用”，并去掉“推广费用使用进度”以满足截图需求。
  const analysisMetrics = ['GMV', 'GSV', '成交商品件数', '客单价', '访客数', '转化率', '订单数', '费比', '利润', '推广费用'];

  // 通用指标卡数据
  const goalMetrics = [
    { label: 'GMV', value: 84725000, budget: 100000000, budgetLabel: '目标金额', completion: 84.7, completionLabel: '达成率', yoy: '↑ 12.5%', mom: '↑ 5.2%', tooltip: '成交总额' },
    { label: 'GSV', value: 68540000, budget: 85000000, budgetLabel: '目标金额', completion: 80.6, completionLabel: '达成率', yoy: '↑ 10.4%', mom: '↑ 4.8%', tooltip: '主营业务收入' },
  ];

  const salesMetrics = [
    { label: '成交商品件数', value: 1254000, unit: '件', mom: '↑ 15.2%' },
    { label: '客单价', value: 324.5, mom: '↘ 1.2%' },
    { label: '访客数', value: 7631578, mom: '↑ 10.4%' },
    { label: '转化率', value: '3.42%', mom: '↑ 0.15%', labelColorClass: 'text-emerald-600 font-bold' },
    { label: '订单数', value: 261000, mom: '↑ 12.1%' },
    { label: '退款金额', value: 16185000, mom: '↘ 2.1%', labelColorClass: 'text-rose-500' }
  ];

  const profitMetrics = [
    { label: '利润', value: 46264500, mom: '↑ 14.2%', labelColorClass: 'text-emerald-700 font-black' },
    { label: '投入费用', value: 22275500, mom: '↑ 8.4%', labelColorClass: 'text-slate-600 font-bold' },
    { label: '推广费用使用进度', value: '78.4%', mom: '↑ 4.2%', labelColorClass: 'text-orange-600 font-bold', tooltip: '年度推广费用预算执行进度' },
    { label: '费比', value: '32.5%', mom: '↑ 1.2%', tooltip: '投入费用 / GSV', labelColorClass: 'text-blue-600 font-bold' },
  ];

  // 投入费用构成数据 (根据平台变化)
  const expenseBreakdownData = useMemo(() => {
    if (platform === '京东') {
      return [
        { name: '快车花费', value: 8540000 },
        { name: '全站花费', value: 6210000 },
        { name: '购物星花费', value: 3120000 },
        { name: '佣金支出', value: 2850000 },
        { name: '其他费用', value: 1555500 },
      ];
    } else if (platform === '拼多多') {
      return [
        { name: '多多进宝', value: 9540000 },
        { name: '全站推广', value: 7210000 },
        { name: '佣金支出', value: 4120000 },
        { name: '其他费用', value: 1405500 },
      ];
    } else {
      return [
        { name: '聚光投放', value: 11540000 },
        { name: '薯条消耗', value: 5210000 },
        { name: '佣金支出', value: 3850000 },
        { name: '其他费用', value: 1675500 },
      ];
    }
  }, [platform]);

  // 修改：在“产品指标分析”页签下，仅针对“品类指标汇总”及其关联的趋势图按钮，将标签“投入费用”改为“推广费用”。
  // 其他地方保持不变以满足“其他地方不要变”的要求。
  const productSummaryMetrics = useMemo(() => [
    { label: 'GMV', value: 84725000, mom: '↑ 5.2%', labelColorClass: 'text-blue-600 font-bold' },
    { label: 'GSV', value: 68540000, mom: '↑ 4.8%', labelColorClass: 'text-indigo-600 font-bold' },
    ...salesMetrics.filter(m => m.label !== '退款金额'),
    ...profitMetrics.filter(m => m.label !== '推广费用使用进度')
  ].map(m => m.label === '投入费用' ? { ...m, label: '推广费用' } : m), [salesMetrics, profitMetrics]);

  // 日期格式化逻辑 (复用)
  const getFormattedLabel = (baseDate: Date, index: number, granularity: string) => {
    const d = new Date(baseDate);
    if (granularity === '日') {
      d.setDate(baseDate.getDate() + index);
      return `${d.getFullYear()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getDate().toString().padStart(2, '0')}`;
    }
    if (granularity === '周') {
      d.setDate(baseDate.getDate() + index * 7);
      const endD = new Date(d); endD.setDate(d.getDate() + 6);
      const f = (date: Date) => `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
      return `${f(d)} ~ ${f(endD)}`;
    }
    if (granularity === '月') {
      d.setMonth(baseDate.getMonth() + index);
      return `${d.getFullYear()}${(d.getMonth() + 1).toString().padStart(2, '0')}`;
    }
    if (granularity === '季') {
      d.setMonth(baseDate.getMonth() + index * 3);
      return `${d.getFullYear()}-Q${Math.floor(d.getMonth() / 3) + 1}`;
    }
    if (granularity === '半年') {
      d.setMonth(baseDate.getMonth() + index * 6);
      return `${d.getFullYear()}${d.getMonth() < 6 ? '上半年' : '下半年'}`;
    }
    if (granularity === '年') {
      d.setFullYear(baseDate.getFullYear() + index);
      return `${d.getFullYear()}`;
    }
    return `P${index + 1}`;
  };

  // 生成根据当前筛选器确定的时间列表
  const dateList = useMemo(() => {
    const dates: string[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return [];
    
    let current = new Date(start);
    let count = 0;
    while (current <= end && count < 100) {
      dates.push(getFormattedLabel(new Date(startDate), count, granularity));
      if (granularity === '日') current.setDate(current.getDate() + 1);
      else if (granularity === '周') current.setDate(current.getDate() + 7);
      else if (granularity === '月') current.setMonth(current.getMonth() + 1);
      else if (granularity === '季') current.setMonth(current.getMonth() + 3);
      else if (granularity === '半年') current.setMonth(current.getMonth() + 6);
      else if (granularity === '年') current.setFullYear(current.getFullYear() + 1);
      else break;
      count++;
    }
    return dates;
  }, [startDate, endDate, granularity]);

  // 生成趋势数据
  const generateTrendData = (metric: string, keys?: string[]) => {
    const data = [];
    const activeKeys = keys || [metric];
    for (let i = 0; i < dateList.length; i++) {
      const label = dateList[i];
      const row: any = { name: label };
      activeKeys.forEach(key => {
        const isRate = key.includes('率') || key.includes('费比') || key.includes('完成率') || key.includes('进度');
        row[key] = isRate ? parseFloat((Math.random() * 5 + 3).toFixed(2)) : parseFloat((Math.random() * 1000000 + 500000).toFixed(2));
      });
      data.push(row);
    }
    return data;
  };

  const generateGoalTrendData = (metric: string) => {
    return generateTrendData(metric, showCompletionTrend ? [metric, '完成率'] : [metric]);
  };

  const generateSalesTrendData = (metric: string) => {
    return generateTrendData(metric);
  };

  const getCompareData = (metric: string, path: string[]) => {
    let items = [];
    if (path.length === 0) {
      items = categoryOptions.filter(c => c !== '全部');
    } else if (path.length === 1) {
      items = ['产品A', '产品B', '产品C', '产品D', '产品E'];
    } else {
      items = ['L_3705489880', 'L_3705489881', 'L_3705489882', 'L_3705489883', 'L_3705489884'];
    }
    
    return items.map(name => ({
      name,
      [metric]: path.length === 0 ? Math.random() * 2000000 : path.length === 1 ? Math.random() * 1000000 : Math.random() * 500000
    }));
  };

  const getContributionData = (metric: string, path: string[]) => {
    let items = [];
    if (path.length === 0) {
      items = categoryOptions.filter(c => c !== '全部');
    } else if (path.length === 1) {
      items = ['产品A', '产品B', '产品C', '产品D'];
    } else {
      items = ['L_3705489880', 'L_3705489881', 'L_3705489882', 'L_3705489883'];
    }

    return items.map(name => ({
      name,
      value: Math.random() * 1000000
    }));
  };

  // 排行榜专用数据逻辑
  const rankingData = useMemo(() => {
    let baseItems = [];
    
    // 如果有下钻路径，则优先遵循下钻逻辑
    if (drillDownPath.length > 0) {
      if (drillDownPath.length === 1) {
        // 品类下钻到产品
        baseItems = ['产品A', '产品B', '产品C', '产品D', '产品E', '产品F', '产品G', '产品H', '产品I', '产品J'];
      } else {
        // 产品下钻到链接
        baseItems = ['L_880', 'L_881', 'L_882', 'L_883', 'L_884', 'L_885', 'L_886', 'L_887', 'L_888', 'L_889'];
      }
    } else {
      // 原始维度筛选逻辑
      if (rankingDimension === '品类') {
        baseItems = categoryOptions.filter(c => c !== '全部');
        if (!rankingCategories.includes('全部')) {
          baseItems = baseItems.filter(c => rankingCategories.includes(c));
        }
      } else if (rankingDimension === '商品链接') {
        baseItems = linkOptions.filter(l => l !== '全部');
        if (!rankingLinks.includes('全部')) {
          baseItems = baseItems.filter(l => rankingLinks.includes(l));
        }
      } else {
        baseItems = productOptions.filter(p => p !== '全部');
        if (!rankingProducts.includes('全部')) {
          baseItems = baseItems.filter(p => rankingProducts.includes(p));
        }
      }
    }

    return baseItems.map(name => ({
      name,
      [activeRankingMetric]: Math.random() * 5000000
    })).sort((a: any, b: any) => (b[activeRankingMetric] as number) - (a[activeRankingMetric] as number)).slice(0, 10);
  }, [rankingDimension, activeRankingMetric, rankingCategories, rankingProducts, rankingLinks, categoryOptions, productOptions, linkOptions, drillDownPath]);

  // --- 6. 业务成交明细逻辑 ---
  const detailHeaders = useMemo(() => {
    return [...selectedTableDimensions, ...selectedTableMetrics];
  }, [selectedTableDimensions, selectedTableMetrics]);

  const detailRows = useMemo(() => {
    const products = [
      { name: '不纠结卸妆油', cat: '卸妆', link: 'L_3705489880' },
      { name: '白嘟嘟卸妆膏', cat: '卸妆', link: 'L_3705489881' },
      { name: '清洁泥膜', cat: '面膜', link: 'L_3705489882' },
      { name: '洁面CP', cat: '洁面', link: 'L_3705489883' },
      { name: '法老眼霜', cat: '眼霜', link: 'L_3705489884' },
      { name: '刺山柑面膜', cat: '面膜', link: 'L_3705489880' }
    ];
    
    const rows: any[][] = [];
    dateList.forEach(date => {
      products.forEach(prodInfo => {
        // 筛选逻辑
        const catMatch = detailCategories.includes('全部') || detailCategories.includes(prodInfo.cat);
        const prodMatch = detailProducts.includes('全部') || detailProducts.includes(prodInfo.name);
        const linkMatch = detailLinks.includes('全部') || detailLinks.includes(prodInfo.link);
        if (!catMatch || !prodMatch || !linkMatch) return;

        const gmv = Math.random() * 5000000 + 1000000;
        const gsv = gmv * 0.82;
        const vol = Math.floor(gmv / 30);
        const visitors = Math.floor(vol / 0.0342);
        const orders = Math.floor(vol * 0.8);
        const exp = gsv * (Math.random() * 0.2 + 0.1);
        const prf = gsv - exp;

        // 动态构建行数据
        const rowData: Record<string, any> = {
          '时间': <span className="font-mono text-blue-600">{date}</span>,
          '平台': platform,
          '渠道': platform === '京东' ? (Math.random() > 0.5 ? '京东-自营' : '京东-POP') : '常规渠道',
          '品类': prodInfo.cat,
          '产品': prodInfo.name,
          '商品链接': prodInfo.link,
          'GMV': formatNumber(gmv),
          'GSV': formatNumber(gsv),
          '成交商品件数': formatNumber(vol),
          '客单价': (gmv / (vol || 1)).toFixed(2),
          '访客数': formatNumber(visitors),
          '转化率': (Math.random() * 3 + 2).toFixed(2) + '%',
          '订单数': formatNumber(orders),
          '退款金额': formatNumber(gmv * 0.15),
          '投入费用': formatNumber(exp),
          '费比': ((exp / gsv) * 100).toFixed(2) + '%',
          '利润': formatNumber(prf)
        };

        const finalRow = detailHeaders.map(h => rowData[h] || '-');
        rows.push(finalRow);
      });
    });
    return rows;
  }, [dateList, platform, detailHeaders, detailCategories, detailProducts, detailLinks]);

  const ContentHeaderWithDrillDown = ({ title, icon, children }: { title: string, icon: React.ReactNode, children?: React.ReactNode }) => (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-50 pb-4">
      <div className="flex items-center space-x-2">
        {icon}
        <h4 className="text-[14px] font-black text-slate-800 tracking-tight">{title}</h4>
        {drillDownPath.length > 0 && (
          <button 
            onClick={() => setDrillDownPath(prev => prev.slice(0, -1))}
            className="flex items-center space-x-1 px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[10px] font-bold border border-blue-100 hover:bg-blue-100 transition-all ml-2"
          >
            <ArrowLeft size={10} />
            <span>返回{drillDownPath.length === 1 ? '品类' : '产品'}层级 (当前: {drillDownPath[drillDownPath.length - 1]})</span>
          </button>
        )}
      </div>
      {children && <div className="flex flex-wrap items-center gap-4">{children}</div>}
    </div>
  );

  const renderProductAnalysisContent = () => (
    <div className="space-y-12">
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <ContentHeaderWithDrillDown title="品类指标汇总" icon={<Activity className="w-5 h-5 text-blue-500" />}>
           <SearchableMultiSelect label="品类" options={categoryOptions} selectedValues={selectedCategories} onChange={setSelectedCategories} placeholder="筛选品类..." />
           <SearchableMultiSelect label="产品" options={productOptions} selectedValues={selectedProducts} onChange={setSelectedProducts} placeholder="筛选产品..." />
        </ContentHeaderWithDrillDown>
        <div className="space-y-8">
          {/* Upper: Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {productSummaryMetrics.map((m, i) => (
              <MetricCard key={i} {...m} />
            ))}
          </div>
          
          {/* Lower: Trend Chart with Tabs */}
          <div className="bg-slate-50/30 p-6 rounded-xl border border-slate-100">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h5 className="text-[13px] font-bold text-slate-700 flex items-center">
                <TrendingUp size={16} className="mr-2 text-blue-500" /> 
                {activeProdSummaryMetric} 时序趋势走势 (按{granularity})
              </h5>
              <div className="text-[10px] text-slate-400 font-medium">展示各项指标在时间轴上的变化趋势</div>
            </div>
            
            {/* Indicator Tabs Switcher */}
            <div className="flex bg-white/60 p-1 rounded-xl border border-slate-200 shadow-inner mb-6 overflow-x-auto no-scrollbar">
              {productSummaryMetrics.map(m => (
                <button 
                  key={m.label} 
                  onClick={() => setActiveProdSummaryMetric(m.label)}
                  className={`flex-1 min-w-[90px] px-3 py-2 text-[11px] font-bold rounded-lg transition-all whitespace-nowrap ${activeProdSummaryMetric === m.label ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700 hover:bg-white/40'}`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="h-[320px]">
              <TrendChart data={generateTrendData(activeProdSummaryMetric)} keys={[activeProdSummaryMetric]} showLabels={false} />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[500px]">
          <ContentHeaderWithDrillDown title="品类贡献占比" icon={<PieChart className="w-5 h-5 text-indigo-500" />} />
          <div className="flex bg-slate-100 p-1 rounded-xl mb-8 w-fit mx-auto">
            {['GMV', 'GSV', '成交商品件数', '订单数'].map(tab => (
              <button key={tab} onClick={() => setActiveContribMetric(tab)} className={`px-6 py-1.5 text-[11px] font-bold rounded-lg transition-all ${activeContribMetric === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>{tab}</button>
            ))}
          </div>
          <div className="flex-1">
            <DistributionChart 
              data={getContributionData(activeContribMetric, drillDownPath)} 
              onSectorClick={(entry) => drillDownPath.length < 2 && setDrillDownPath(prev => [...prev, entry.name])}
            />
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col min-h-[500px]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-50 pb-4">
            <div className="flex items-center space-x-2">
              <ListOrdered className="w-5 h-5 text-amber-500" />
              <h4 className="text-[14px] font-black text-slate-800 tracking-tight">Top 10 产品排行榜</h4>
              {drillDownPath.length > 0 && (
                <button 
                  onClick={() => setDrillDownPath(prev => prev.slice(0, -1))}
                  className="flex items-center space-x-1 px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[10px] font-bold border border-blue-100 hover:bg-blue-100 transition-all ml-2"
                >
                  <ArrowLeft size={10} />
                  <span>返回{drillDownPath.length === 1 ? '品类' : '产品'}层级 (当前: {drillDownPath[drillDownPath.length - 1]})</span>
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Select label="排序维度" value={rankingDimension} options={rankingDimensionOptions} onChange={setRankingDimension} />
            </div>
          </div>
          <div className="flex bg-slate-100 p-1 rounded-xl mb-8 w-fit mx-auto">
            {['GMV', 'GSV'].map(tab => (
              <button key={tab} onClick={() => setActiveRankingMetric(tab)} className={`px-8 py-1.5 text-[11px] font-bold rounded-lg transition-all ${activeRankingMetric === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>{tab}</button>
            ))}
          </div>
          <div className="flex-1">
            <HorizontalBarChart 
              data={rankingData} 
              dataKey={activeRankingMetric} 
              color="#3b82f6" 
              onBarClick={(entry) => drillDownPath.length < 2 && setDrillDownPath(prev => [...prev, entry.name])}
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <ContentHeaderWithDrillDown title="品类指标汇总对比" icon={<BarChart3 className="w-5 h-5 text-emerald-500" />} />
        <div className="flex bg-slate-100 p-1 rounded-xl mb-8 overflow-x-auto no-scrollbar">
          {analysisMetrics.map(tab => (
            <button key={tab} onClick={() => setActiveCompareMetric(tab)} className={`px-6 py-1.5 text-[11px] font-bold rounded-lg transition-all whitespace-nowrap ${activeCompareMetric === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>{tab}</button>
          ))}
        </div>
        <div className="h-[400px]">
          <SimpleBarChart 
            data={getCompareData(activeCompareMetric, drillDownPath)} 
            dataKey={activeCompareMetric} 
            color="#10b981"
            onBarClick={(entry) => drillDownPath.length < 2 && setDrillDownPath(prev => [...prev, entry.name])}
          />
        </div>
      </div>

      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
        <ContentHeaderWithDrillDown title="品类趋势对比" icon={<LineChart className="w-5 h-5 text-rose-500" />} />
        <div className="flex bg-slate-100 p-1 rounded-xl mb-8 overflow-x-auto no-scrollbar">
          {analysisMetrics.map(tab => (
            <button key={tab} onClick={() => setActiveTrendCompareMetric(tab)} className={`px-6 py-1.5 text-[11px] font-bold rounded-lg transition-all whitespace-nowrap ${activeTrendCompareMetric === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}>{tab}</button>
          ))}
        </div>
        <div className="h-[400px]">
          <TrendChart 
            data={generateTrendData(activeTrendCompareMetric, drillDownPath.length === 0 ? categoryOptions.filter(c => c !== '全部') : drillDownPath.length === 1 ? ['产品A', '产品B', '产品C'] : ['L_880', 'L_881', 'L_882'])} 
            keys={drillDownPath.length === 0 ? categoryOptions.filter(c => c !== '全部') : drillDownPath.length === 1 ? ['产品A', '产品B', '产品C'] : ['L_880', 'L_881', 'L_882']}
            showLabels={false}
            onLineClick={(key) => drillDownPath.length < 2 && setDrillDownPath(prev => [...prev, key])}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 pb-12">
      <FilterBar
        extra={
          <div className="flex bg-slate-100 p-1 rounded-xl w-full border border-slate-200 shadow-sm">
            <button 
              onClick={() => setActiveMainTab('overview')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-bold transition-all ${activeMainTab === 'overview' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <LayoutDashboard size={14} />
              <span>店铺指标总览</span>
            </button>
            <button 
              onClick={() => setActiveMainTab('product')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-bold transition-all ${activeMainTab === 'product' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Package size={14} />
              <span>产品指标分析</span>
            </button>
            <button 
              onClick={() => setActiveMainTab('detail')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-bold transition-all ${activeMainTab === 'detail' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <ClipboardList size={14} />
              <span>业务成交明细</span>
            </button>
          </div>
        }
      >
        <SegmentedControl 
          label="时间粒度" 
          options={['日', '周', '月', '季', '半年', '年']} 
          value={granularity} 
          onChange={setGranularity} 
        />
        <div className="flex items-center space-x-2">
          <label className="text-[12px] font-bold text-slate-500">时间范围</label>
          <div className="flex items-center bg-white border border-slate-200 rounded-lg px-2 h-8">
            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="text-[11px] font-bold text-slate-700 outline-none bg-transparent" />
            <span className="mx-1 text-slate-300">-</span>
            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="text-[11px] font-bold text-slate-700 outline-none bg-transparent" />
          </div>
        </div>
        <Select label="品牌" value={brand} options={BRANDS} onChange={setBrand} />
        <Select label="平台" value={platform} options={platformOptions} onChange={setPlatform} />
        <MultiSelect label="渠道" options={getChannelOptions} selectedValues={channels} onChange={setChannels} />
      </FilterBar>

      {/* 模块：店铺指标总览 */}
      {activeMainTab === 'overview' && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <Section title="销售目标指标" icon={<Target className="w-4 h-4 text-rose-500" />}>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {goalMetrics.map((m, i) => (
                  <div key={i} className="lg:col-span-2 max-w-2xl">
                    <MetricCard {...m} />
                  </div>
                ))}
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                    <ChartArea className="w-4 h-4 mr-2 text-blue-500" />
                    目标趋势深度分析 {showCompletionTrend && '与完成率对照'}
                  </h4>
                  <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
                    {['GMV', 'GSV'].map(tab => (
                      <button 
                        key={tab}
                        onClick={() => setActiveGoalTrendTab(tab)}
                        className={`px-8 py-1.5 text-[11px] font-bold rounded-lg transition-all ${activeGoalTrendTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {tab} 趋势
                      </button>
                    ))}
                  </div>
                </div>
                <div className="h-[340px]">
                  <TrendChart 
                    data={generateGoalTrendData(activeGoalTrendTab)} 
                    keys={showCompletionTrend ? [activeGoalTrendTab, '完成率'] : [activeGoalTrendTab]}
                    showLabels={false}
                  />
                </div>
              </div>
            </div>
          </Section>

          <Section title="核心销售指标" icon={<ShoppingCart className="w-4 h-4 text-blue-600" />}>
            <div className="space-y-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {salesMetrics.map((m, i) => (
                  <MetricCard key={i} {...m} />
                ))}
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                  <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                    <TrendingUp className="w-4 h-4 mr-2 text-blue-500" />
                    {activeSalesMetric} 走势分析 (按{granularity})
                  </h4>
                </div>
                {/* Switcher Tabs placed in dedicated row below header */}
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner mb-6 overflow-x-auto no-scrollbar max-w-full">
                  {salesMetrics.map(m => (
                    <button 
                      key={m.label} 
                      onClick={() => setActiveSalesMetric(m.label)}
                      className={`flex-1 px-6 py-1.5 text-[11px] font-bold rounded-lg transition-all whitespace-nowrap ${activeSalesMetric === m.label ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <div className="h-[360px]">
                  <TrendChart data={generateSalesTrendData(activeSalesMetric)} keys={[activeSalesMetric]} />
                </div>
              </div>
            </div>
          </Section>

          <Section title="利润指标" icon={<DollarSign className="w-4 h-4 text-emerald-600" />}>
            <div className="space-y-6">
              <div className="flex items-center justify-between bg-white/50 p-2 rounded-lg border border-slate-100">
                <div className="flex items-center space-x-2 px-3 text-slate-400">
                  <Layers className="w-4 h-4" />
                  <span className="text-[11px] font-medium">财务敏感数据受限展示</span>
                </div>
                <button 
                  onClick={() => setShowProfitData(!showProfitData)}
                  className={`flex items-center space-x-2 px-4 py-1.5 rounded-lg text-[11px] font-bold transition-all ${showProfitData ? 'bg-white text-blue-600 border border-blue-200 shadow-sm' : 'bg-slate-200 text-slate-500'}`}
                >
                  {showProfitData ? <Eye size={14} /> : <EyeOff size={14} />}
                  <span>{showProfitData ? '利润类指标已显示' : '利润类指标已隐藏'}</span>
                </button>
              </div>
              {showProfitData ? (
                <div className="space-y-6 animate-in fade-in duration-500">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    {profitMetrics.map((m, i) => (
                      <MetricCard key={i} {...m} />
                    ))}
                  </div>
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                        <LineChart className="w-4 h-4 mr-2 text-emerald-600" />
                        {activeProfitTrendTab} 时序趋势走势 (按{granularity})
                      </h4>
                    </div>
                    {/* Switcher Tabs moved to dedicated row below header */}
                    <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner mb-6">
                      {['利润', '投入费用', '推广费用使用进度', '费比'].map(tab => (
                        <button 
                          key={tab}
                          onClick={() => setActiveProfitTrendTab(tab)}
                          className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all ${activeProfitTrendTab === tab ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                          {tab} 趋势
                        </button>
                      ))}
                    </div>
                    <div className="h-[340px]">
                      <TrendChart data={generateSalesTrendData(activeProfitTrendTab)} keys={[activeProfitTrendTab]} showLabels={true} />
                    </div>
                  </div>

                  {/* 新增：投入费用构成占比 */}
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                      <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                        <PieChartIcon className="w-4 h-4 mr-2 text-indigo-500" />
                        {platform} 投入费用构成占比分析
                      </h4>
                      <div className="text-[10px] text-slate-400 font-medium">展示各项费用的具体数值及其在总投入中的占比</div>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      <div className="lg:col-span-5 h-[300px]">
                        <DistributionChart data={expenseBreakdownData} />
                      </div>
                      <div className="lg:col-span-7 flex flex-col justify-center">
                        <div className="bg-slate-50/50 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                          <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-100/80 border-b border-slate-200">
                              <tr>
                                <th className="px-5 py-3 text-[11px] font-black text-slate-500 uppercase tracking-wider">费用项</th>
                                <th className="px-5 py-3 text-[11px] font-black text-slate-500 uppercase tracking-wider text-right">金额 (¥)</th>
                                <th className="px-5 py-3 text-[11px] font-black text-slate-500 uppercase tracking-wider text-right">占比</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 bg-white/40">
                              {expenseBreakdownData.map((item, idx) => {
                                const total = expenseBreakdownData.reduce((acc, cur) => acc + cur.value, 0);
                                const percent = ((item.value / total) * 100).toFixed(1);
                                return (
                                  <tr key={idx} className="hover:bg-blue-50/30 transition-colors group">
                                    <td className="px-5 py-3.5">
                                      <span className="text-[12px] font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{item.name}</span>
                                    </td>
                                    <td className="px-5 py-3.5 text-right font-mono text-[13px] font-black text-slate-800">
                                      {formatNumber(item.value)}
                                    </td>
                                    <td className="px-5 py-3.5 text-right">
                                      <span className="inline-flex items-center justify-center px-2 py-0.5 rounded text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 shadow-sm min-w-[45px]">
                                        {percent}%
                                      </span>
                                    </td>
                                  </tr>
                                );
                              })}
                              {/* 合计行直接显示在表格里 */}
                              <tr className="bg-slate-50/80 font-black border-t-2 border-slate-200">
                                <td className="px-5 py-4 text-[12px] text-slate-900">总投入费用合计</td>
                                <td className="px-5 py-4 text-right font-mono text-[14px] text-slate-900">
                                  ¥{formatNumber(expenseBreakdownData.reduce((acc, cur) => acc + cur.value, 0))}
                                </td>
                                <td className="px-5 py-4 text-right">
                                  <span className="inline-flex items-center justify-center px-2 py-0.5 rounded text-[10px] font-bold text-slate-600 bg-slate-200 border border-slate-300 shadow-sm min-w-[45px]">
                                    100.0%
                                  </span>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div className="mt-4 px-2">
                           <div className="h-1 w-full bg-blue-500 rounded-full opacity-10"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-100/50 rounded-xl border border-dashed border-slate-300 py-12 flex flex-col items-center justify-center space-y-2">
                  <EyeOff size={24} className="text-slate-300" />
                  <p className="text-slate-400 text-sm font-medium">敏感财务数据已隐藏，请点击上方开关查看</p>
                </div>
              )}
            </div>
          </Section>
        </div>
      )}

      {/* 模块：产品指标分析 */}
      {activeMainTab === 'product' && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6">
          {renderProductAnalysisContent()}
        </div>
      )}

      {/* 模块：业务成交明细 */}
      {activeMainTab === 'detail' && (
        <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 space-y-6">
          <Section title="明细筛选与配置" icon={<Settings2 className="w-4 h-4 text-slate-500" />}>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 局部筛选器 */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <Filter size={14} className="text-blue-500" />
                    <span className="text-[12px] font-bold text-slate-700">局部内容筛选</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <SearchableMultiSelect label="品类" options={categoryOptions} selectedValues={detailCategories} onChange={setDetailCategories} placeholder="筛选品类..." />
                    <SearchableMultiSelect label="产品" options={productOptions} selectedValues={detailProducts} onChange={setDetailProducts} placeholder="筛选产品..." />
                    <SearchableMultiSelect label="商品链接" options={linkOptions} selectedValues={detailLinks} onChange={setDetailLinks} placeholder="筛选商品链接..." />
                  </div>
                </div>

                {/* 列表显示配置 */}
                <div className="space-y-4 border-l border-slate-100 pl-8">
                  <div className="flex items-center space-x-2 mb-2">
                    <TableProperties size={14} className="text-indigo-500" />
                    <span className="text-[12px] font-bold text-slate-700">列表展示配置 (动态列)</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4">
                    <MultiSelect label="展示维度" options={dimensionOptions} selectedValues={selectedTableDimensions} onChange={setSelectedTableDimensions} />
                    <MultiSelect label="展示指标" options={metricOptions} selectedValues={selectedTableMetrics} onChange={setSelectedTableMetrics} />
                  </div>
                </div>
              </div>
            </div>
          </Section>

          <Section title="业务成交明细数据" icon={<BarChart3 className="w-4 h-4 text-indigo-500" />}>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Box className="w-4 h-4 text-blue-500" />
                  <span className="text-[13px] font-bold text-slate-700">多维度交叉表现明细</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1 bg-white border border-slate-100 rounded-md">
                  <Calendar size={12} className="text-slate-400" />
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">数据周期分布</span>
                </div>
              </div>
              <Table 
                headers={detailHeaders} 
                rows={detailRows} 
                pageSize={15} 
                stickyCount={selectedTableDimensions.length}
                columnWidths={[120, 80, 120, 100, 150, 150, 100, 100, 100, 100, 80, 80, 100, 100, 100, 80, 100]}
              />
            </div>
          </Section>
        </div>
      )}
    </div>
  );
};

export default MultiPlatformOverview;