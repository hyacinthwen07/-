
import React, { useState, useMemo, useEffect } from 'react';
import { MetricCard, FilterBar, Select, Table, Section, SegmentedControl, formatNumber, MultiSelect } from '../components/SharedUI';
import { 
  TrendChart as TrendChartComp, 
  DistributionChart as DistChart, 
  StackedBarChart as StackedChart, 
  HorizontalBarChart as HorizontalChart,
  COLORS 
} from '../components/Charts';
import { BRANDS } from '../constants';
import { Video, BarChart4, Target, Users, PlayCircle, Star, Wallet, Activity, TrendingUp, Filter, ListOrdered, Share2, UserCheck, Info, LineChart, ShoppingCart, Tag, BarChart3, PieChart, Award } from 'lucide-react';

const PRODUCT_OPTIONS = ['泥多多', '小亲净', '男士洁面', '不纠结2.0', '白嘟嘟', '免洗'];
const AGENCY_LIST = ['星辉文化', '无忧传媒', '愿景娱乐', '美腕', '其他机构'];
const INFLUENCER_LIST = ['张雨绮', '衣哥', '搭搭', '我是张凯毅'];

const ShortVideoCart: React.FC = () => {
  // 顶层 Tab 状态
  const [activeTab, setActiveTab] = useState<'sales' | 'content' | 'influencer' | 'finance'>('sales');
  
  // 全局维度筛选
  const [granularity, setGranularity] = useState('日');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-01-12');
  const [brand, setBrand] = useState('红之');
  
  // 机构和产品筛选器
  const [agencyFilter, setAgencyFilter] = useState('全部机构');
  const [productFilter, setProductFilter] = useState('全部产品');

  // 局部筛选器状态
  const [localAgencyFilter, setLocalAgencyFilter] = useState('全部机构');
  const [tableAgencyFilters, setTableAgencyFilters] = useState<string[]>(['全部']);
  const [tableInfluencerFilters, setTableInfluencerFilters] = useState<string[]>(['全部']);
  
  // 各机构 ROI 走势局部多选筛选器
  const [selectedRoiAgencies, setSelectedRoiAgencies] = useState<string[]>([AGENCY_LIST[0]]);
  
  // 当前趋势图显示的指标
  const [activeTrendMetric, setActiveTrendMetric] = useState('GMV');
  // 引流路径高亮状态
  const [activeDrainageMetric, setActiveDrainageMetric] = useState('直播间直接成交');

  // 日期格式化辅助函数
  const formatLabelByGranularity = (date: Date, grad: string) => {
    const y = date.getFullYear();
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const d = date.getDate().toString().padStart(2, '0');
    
    switch (grad) {
      case '日':
        return `${y}-${m}-${d}`;
      case '周': {
        const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
        const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
        const weekNum = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
        return `${y} 第${weekNum.toString().padStart(2, '0')}周`;
      }
      case '月':
        return `${y}${m}`;
      case '季':
        return `${y} Q${Math.floor(date.getMonth() / 3) + 1}`;
      case '半年':
        return date.getMonth() < 6 ? `${y} 上半年` : `${y} 下半年`;
      case '年':
        return `${y}`;
      default:
        return `${y}-${m}-${d}`;
    }
  };

  const dateList = useMemo(() => {
    const dates: string[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return [startDate];
    
    let current = new Date(start);
    let safety = 0;
    while (current <= end && safety < 100) {
      safety++;
      const label = formatLabelByGranularity(current, granularity);
      if (!dates.includes(label)) dates.push(label);

      let next = new Date(current);
      if (granularity === '日') next.setDate(current.getDate() + 1);
      else if (granularity === '周') next.setDate(current.getDate() + 7);
      else if (granularity === '月') next.setMonth(current.getMonth() + 1);
      else if (granularity === '季') next.setMonth(current.getMonth() + 3);
      else if (granularity === '半年') next.setMonth(current.getMonth() + 6);
      else if (granularity === '年') next.setFullYear(current.getFullYear() + 1);
      else next.setDate(current.getDate() + 1); 
      
      current = next;
    }
    return dates;
  }, [startDate, endDate, granularity]);

  const generateTrendData = (metric: string | string[]) => {
    const metrics = Array.isArray(metric) ? metric : [metric];
    return dateList.map(label => {
      const dataPoint: any = { name: label };
      metrics.forEach(m => {
        const isRate = m.includes('率') || m.includes('ROI') || m.includes('占比');
        const baseValue = isRate ? Math.random() * 5 + 30 : Math.random() * 500000 + 100000;
        dataPoint[m] = parseFloat(baseValue.toFixed(2));
      });
      return dataPoint;
    });
  };

  const trendData = useMemo(() => generateTrendData(activeTrendMetric), [activeTrendMetric, dateList]);
  const drainageTrendData = useMemo(() => generateTrendData(['直播间直接GMV', '看后搜GMV', '店铺页GMV', '其他GMV']), [dateList]);
  
  const customerTrendData = useMemo(() => {
    return dateList.map(label => {
      const firstRate = Math.random() * 15 + 60;
      const repeatRate = 100 - firstRate;
      return {
        name: label,
        '首购支付GMV': Math.floor(Math.random() * 20000 + 400000),
        '复购支付GMV': Math.floor(Math.random() * 15000 + 200000),
        '首购率': parseFloat(firstRate.toFixed(2)),
        '复购率': parseFloat(repeatRate.toFixed(2))
      };
    });
  }, [dateList]);

  // 爆款素材精细化标签分析表头
  const tagMetricHeaders = ['素材标签', '素材数', '爆款素材数', '总消耗', '总消耗具体值', 'GMV', 'GMV具体值', 'GMV ROI'];
  const tagMetricRows = [
    ['送礼场景测试', '125', '18', '8.5W', '85,000.00', '24.5W', '245,000.00', '2.88'],
    ['潜力内容', '156', '22', '9.8W', '98,000.00', '31.2W', '312,000.00', '3.18'],
  ];

  const topInfluencerRows = [
    ['1', '李佳琦', '美腕', '220,000', '1,350,000', '1,210,000', '6.14', '5.50'],
    ['2', '董宇辉', '与辉同行', '110,000', '980,000', '890,000', '8.91', '8.09'],
    ['3', '广东夫妇', '无忧传媒', '195,000', '920,000', '810,000', '4.72', '4.15'],
    ['4', '东方甄选', '新东方', '135,000', '820,000', '750,000', '6.07', '5.56'],
    ['5', '贾乃亮', '个人', '115,000', '710,000', '620,000', '6.17', '5.39'],
    ['6', '小杨哥', '三只羊', '160,000', '650,000', '580,000', '4.06', '3.63'],
    ['7', '张雨绮', '星辉文化', '120,000', '450,000', '380,000', '3.75', '3.17'],
    ['8', '陈赫', '泰洋川禾', '95,000', '340,000', '295,000', '3.58', '3.11'],
    ['9', '衣哥', '无忧传媒', '80,000', '320,000', '280,000', '4.00', '3.50'],
    ['10', '朱梓骁', '个人', '75,000', '290,000', '255,000', '3.87', '3.40'],
  ];

  const influencerGmvData = useMemo(() => 
    topInfluencerRows.map(r => ({ name: r[1], GMV: parseFloat(r[4].replace(/,/g, '')) }))
      .sort((a, b) => b.GMV - a.GMV).slice(0, 20), 
  [topInfluencerRows]);

  const influencerGsvData = useMemo(() => 
    topInfluencerRows.map(r => ({ name: r[1], GSV: parseFloat(r[5].replace(/,/g, '')) }))
      .sort((a, b) => b.GSV - a.GSV).slice(0, 20), 
  [topInfluencerRows]);

  const productContributionData = useMemo(() => {
    const baseValues = [454300, 326400, 219100, 127600, 98000, 75000];
    const total = baseValues.reduce((a, b) => a + b, 0);
    return PRODUCT_OPTIONS.map((name, i) => ({
      name,
      value: baseValues[i],
      ratio: ((baseValues[i] / total) * 100).toFixed(1) + '%'
    }));
  }, []);

  const productTrendData = useMemo(() => {
    return dateList.map(date => {
      const point: any = { name: date };
      PRODUCT_OPTIONS.forEach(p => {
        point[p] = Math.floor(Math.random() * 80000 + 20000);
      });
      return point;
    });
  }, [dateList]);

  const agencyContributionData = useMemo(() => {
    const baseValues = [654000, 485000, 321000, 285000, 154000];
    const total = baseValues.reduce((a, b) => a + b, 0);
    return AGENCY_LIST.map((name, i) => ({
      name,
      value: baseValues[i],
      ratio: ((baseValues[i] / total) * 100).toFixed(1) + '%'
    }));
  }, []);

  const agencyTrendData = useMemo(() => {
    return dateList.map(date => {
      const point: any = { name: date };
      AGENCY_LIST.forEach(a => {
        point[a] = Math.floor(Math.random() * 100000 + 30000);
      });
      return point;
    });
  }, [dateList]);

  const agencyRoiTrendData = useMemo(() => {
    return dateList.map(date => {
      const point: any = { name: date };
      AGENCY_LIST.forEach(a => {
        point[`${a} GMV`] = Math.floor(Math.random() * 300000 + 100000);
        point[`${a} ROI`] = parseFloat((Math.random() * 2 + 1.2).toFixed(2));
      });
      return point;
    });
  }, [dateList]);

  const handleAgencyChange = (val: string) => {
    setAgencyFilter(val);
  };

  const salesSummaryMetrics = [
    { label: 'GMV', value: 1254800, budget: 1500000, budgetLabel: '目标', completion: 83.6, yoy: '↑ 15.2%', mom: '↑ 12.1%', infoValue: '1,254,800.00' },
    { label: 'GSV', value: 1024500, budget: 1250000, budgetLabel: '目标', completion: 82.0, yoy: '↑ 11.4%', mom: '↑ 10.5%', infoValue: '1,024,500.00' },
    { label: '总消耗', value: 896000, yoy: '↑ 18.2%', mom: '↑ 14.8%', infoValue: '896,000.00', labelColorClass: 'text-orange-600 font-bold' },
    { label: 'GMV ROI', value: 1.47, budget: 2.0, completion: 73.5, yoy: '↑ 0.15', mom: '↘ 0.2', labelColorClass: 'text-blue-600 font-bold' },
    { label: 'GSV ROI', value: 1.20, budget: 1.6, completion: 75.0, yoy: '↑ 0.08', mom: '↘ 0.1' },
    { label: '退款率', value: '18.4%', yoy: '↘ 1.5%', mom: '↑ 1.2%', labelColorClass: 'text-rose-500' },
    { label: '转化率', value: '3.45%', yoy: '↑ 0.5%', mom: '↑ 0.2%' },
  ];

  // 财务与预算专用指标
  const financeMetrics = [
    { label: '整体费比', value: '32.1%', tooltip: '总费用 / GSV' },
    { 
      label: '预算总额', 
      value: 2000000, 
      infoValue: '2,000,000.00',
      secondaryMetrics: [
        { label: '预算已用', value: 1250000, colorClass: 'text-slate-900 font-bold' },
        { label: '具体金额', value: '1,250,000.00', colorClass: 'text-slate-500 font-medium' }
      ],
      completion: 62.5,
      completionLabel: '使用率'
    },
    { 
      label: '投流预算', 
      value: 1500000, 
      infoValue: '1,500,000.00',
      secondaryMetrics: [
        { label: '投流预算已用', value: 950000, colorClass: 'text-slate-900 font-bold' },
        { label: '具体金额', value: '950,000.00', colorClass: 'text-slate-500 font-medium' }
      ],
      completion: 63.3,
      completionLabel: '使用率'
    },
    { 
      label: '稿费预算', 
      value: 150000, 
      infoValue: '150,000.00',
      secondaryMetrics: [
        { label: '稿费预算已用', value: 85000, colorClass: 'text-slate-900 font-bold' },
        { label: '具体金额', value: '85,000.00', colorClass: 'text-slate-500 font-medium' }
      ],
      completion: 56.7,
      completionLabel: '使用率'
    }
  ];

  const productHeaders = [
    '时间', '产品/SKU', 'GMV', 'GMV具体值', 'GMV达成率', 'GSV', 'GSV具体值', '成交件数', '总消耗', '总消耗具体值', 'GMV ROI', 'GSV ROI', '销售占比', '退款率', '点击率', '转化率'
  ];
  
  const productRows = useMemo(() => {
    const baseProducts = [
      { name: '泥多多', val: 454300, ad: 17600, orders: 554, gmvRoi: 2.04, gsvRoi: 1.73, share: '29.8%', refund: '13.8%' },
      { name: '小亲净', val: 326400, ad: 36400, orders: 554, gmvRoi: 2.46, gsvRoi: 3.02, share: '22.6%', refund: '14.6%' },
      { name: '男士洁面', val: 219100, ad: 48000, orders: 147, gmvRoi: 3.25, gsvRoi: 1.57, share: '28.1%', refund: '14.9%' },
      { name: '不纠结2.0', val: 127600, ad: 48800, orders: 219, gmvRoi: 3.25, gsvRoi: 2.19, share: '24.6%', refund: '10.1%' },
      { name: '白嘟嘟', val: 98000, ad: 12000, orders: 180, gmvRoi: 2.85, gsvRoi: 2.10, share: '15.2%', refund: '12.5%' },
      { name: '免洗', val: 75000, ad: 8500, orders: 120, gmvRoi: 3.12, gsvRoi: 2.45, share: '12.4%', refund: '11.8%' }
    ];
    const rows: any[][] = [];
    dateList.forEach(date => {
      baseProducts.forEach(p => {
        if (productFilter !== '全部产品' && !p.name.includes(productFilter)) return;
        const dailyGmv = p.val + (Math.random() - 0.5) * 10000;
        const dailyAd = p.ad + (Math.random() - 0.5) * 2000;
        const dailyGsv = dailyGmv * (1 - parseFloat(p.refund) / 100);
        
        rows.push([
          date, 
          p.name, 
          formatNumber(dailyGmv), 
          dailyGmv.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          (Math.random() * 10 + 85).toFixed(1) + '%',
          formatNumber(dailyGsv), 
          dailyGsv.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          Math.floor(p.orders + (Math.random() - 0.5) * 50), 
          formatNumber(dailyAd), 
          dailyAd.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          p.gmvRoi, p.gsvRoi, p.share, p.refund, 
          (Math.random() * 2 + 3).toFixed(2) + '%', (Math.random() * 1 + 3).toFixed(2) + '%'
        ]);
      });
    });
    return rows;
  }, [dateList, productFilter]);

  const agencyHeaders = ['时间', '机构', '达人', '产品', '总消耗', 'GMV', 'GSV', 'GMV ROI', 'GSV ROI', '销售占比'];
  const agencyRows = useMemo(() => {
    const baseAgencies = [
      { name: '星辉文化 / 张雨绮', agency: '星辉文化', influencer: '张雨绮' },
      { name: '无忧传媒 / 衣哥', agency: '无忧传媒', influencer: '衣哥' },
      { name: '愿景娱乐 / 凯毅', agency: '愿景娱乐', influencer: '我是张凯毅' },
      { name: '美腕 / 搭搭', agency: '美腕', influencer: '搭搭' },
      { name: '其他机构 / 达人A', agency: '其他机构', influencer: '达人A' }
    ];
    const rows: any[][] = [];
    dateList.forEach(date => {
      baseAgencies.forEach(a => {
        // Global Filter
        if (agencyFilter !== '全部机构' && a.agency !== agencyFilter) return;
        // Local Section Filter
        if (localAgencyFilter !== '全部机构' && a.agency !== localAgencyFilter) return;
        // Table Specific Multi-Filters
        if (!tableAgencyFilters.includes('全部') && !tableAgencyFilters.includes(a.agency)) return;
        if (!tableInfluencerFilters.includes('全部') && !tableInfluencerFilters.includes(a.influencer)) return;

        PRODUCT_OPTIONS.forEach(prod => {
          if (productFilter !== '全部产品' && prod !== productFilter) return;
          const adValue = Math.random() * 20000 + 10000;
          const gmvValue = Math.random() * 80000 + 50000;
          rows.push([
            date, a.agency, a.influencer, prod, formatNumber(adValue), formatNumber(gmvValue), formatNumber(gmvValue * 0.8),
            (Math.random() * 1.5 + 2).toFixed(2), (Math.random() * 1.5 + 1.5).toFixed(2), (Math.random() * 8 + 10).toFixed(2) + '%'
          ]);
        });
      });
    });
    return rows;
  }, [dateList, agencyFilter, localAgencyFilter, productFilter, tableAgencyFilters, tableInfluencerFilters]);

  const drainageData = [
    { name: '直播间直接GMV', value: 652400, mom: '↑ 8.4%', yoy: '↑ 12.5%' },
    { name: '看后搜GMV', value: 312500, mom: '↑ 15.2%', yoy: '↑ 18.4%' },
    { name: '店铺页GMV', value: 185400, mom: '↑ 4.1%', yoy: '↑ 7.2%' },
    { name: '其他GMV', value: 104500, mom: '↘ 2.3%', yoy: '↘ 5.1%' }
  ];

  const totalMaterialCount = 425;
  const contentSummary = [
    { label: '全量素材数', value: totalMaterialCount, yoy: '↑ 12.5%', mom: '↑ 5.2%' },
    { label: '爆款素材数', value: 38, tooltip: 'GMV >= 10,000 的素材', yoy: '↑ 8.4%', mom: '↑ 4.2%' },
    { label: '总消耗', value: 896000, yoy: '↑ 18.2%', mom: '↑ 14.8%', labelColorClass: 'text-orange-600 font-bold' },
    { label: 'GMV', value: 1254800, yoy: '↑ 15.2%', mom: '↑ 12.1%' },
    { label: 'GMV ROI', value: 1.47, yoy: '↑ 0.15', mom: '↘ 0.2', labelColorClass: 'text-blue-600 font-bold' },
  ];
  const explosiveBreakdown = { A: 12, B: 16, C: 10, total: 38 };

  const budgetItems = [
    { name: '总消耗', value: 896000, ratio: '71.7%' },
    { name: '达人稿费', value: 85000, ratio: '6.8%' },
    { name: '坑位费', value: 250000, ratio: '20.0%' },
    { name: '素材制作费', value: 19000, ratio: '1.5%' }
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="sticky top-0 z-40 bg-[#f8fafc] -mx-6 px-6 pt-0">
        <FilterBar>
          <SegmentedControl label="时间周期" options={['日', '周', '月', '季', '半年', '年', '自定义']} value={granularity} onChange={setGranularity} />
          <div className="flex items-center space-x-2">
            <label className="text-[12px] font-bold text-slate-500">时间范围</label>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg overflow-hidden h-8">
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="px-2 py-1 text-[11px] font-bold text-slate-700 outline-none border-none w-32 bg-transparent cursor-pointer" />
              <span className="text-slate-300 px-1">-</span>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="px-2 py-1 text-[11px] font-bold text-slate-700 outline-none border-none w-32 bg-transparent cursor-pointer" />
            </div>
          </div>
          <Select label="品牌" value={brand} options={BRANDS} onChange={setBrand} />
          <Select label="机构" value={agencyFilter} options={['全部机构', ...AGENCY_LIST]} onChange={handleAgencyChange} />
          <Select label="产品" value={productFilter} options={['全部产品', ...PRODUCT_OPTIONS]} onChange={setProductFilter} />
        </FilterBar>

        <div className="pb-4 -mt-4">
          <div className="flex border-b border-slate-200 bg-white rounded-xl overflow-hidden shadow-sm">
            {[
              { id: 'sales', label: '销售指标分析', icon: <TrendingUp size={14}/> },
              { id: 'content', label: '内容指标监控', icon: <PlayCircle size={14}/> },
              { id: 'influencer', label: '达人绩效排行', icon: <Users size={14}/> },
              { id: 'finance', label: '财务与预算', icon: <Wallet size={14}/> }
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id as any)} 
                className={`flex items-center space-x-2 px-8 py-3.5 text-[13px] font-bold transition-all ${activeTab === tab.id ? 'text-blue-600 border-b-2 border-blue-600 bg-white shadow-[0_-2px_0_inset_white]' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {activeTab === 'sales' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <Section title="业务整体销售概况" icon={<BarChart4 className="w-4 h-4 text-blue-500" />}>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
              {salesSummaryMetrics.map((m, i) => (
                <div key={i} onClick={() => setActiveTrendMetric(m.label)} className={`cursor-pointer transition-all ${activeTrendMetric === m.label ? 'ring-2 ring-blue-500 ring-offset-2 rounded-xl' : ''}`}>
                  <MetricCard {...m} labelColorClass={activeTrendMetric === m.label ? 'text-blue-600 font-bold' : undefined} />
                </div>
              ))}
            </div>
          </Section>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-sm font-bold text-slate-700 flex items-center"><LineChart className="w-4 h-4 mr-2 text-blue-500" />{activeTrendMetric} 趋势图分析</h3>
               <div className="text-[10px] text-slate-400 font-medium bg-slate-50 px-3 py-1 rounded-full border border-slate-100">提示：点击上方指标卡片可动态切换趋势维度</div>
            </div>
            <div className="flex-1 h-[320px]"><TrendChartComp data={trendData} keys={[activeTrendMetric]} /></div>
          </div>

          <Section title="产品销售情况" icon={<ShoppingCart className="w-4 h-4 text-blue-500" />}>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 border-b border-slate-100">
                 <div className="lg:col-span-5 bg-slate-50/30 p-4 rounded-xl border border-slate-100 h-[380px]">
                   <DistChart title="各产品GMV贡献占比" data={productContributionData} />
                 </div>
                 <div className="lg:col-span-7 bg-slate-50/30 p-4 rounded-xl border border-slate-100 h-[380px]">
                   <h4 className="text-[12px] font-bold text-slate-600 mb-6 flex items-center"><BarChart3 className="w-4 h-4 mr-2 text-blue-500" /> 各产品GMV趋势</h4>
                   <div className="h-[290px]"><StackedChart data={productTrendData} keys={PRODUCT_OPTIONS} /></div>
                 </div>
               </div>
               <Table headers={productHeaders} rows={productRows} pageSize={10} stickyCount={2} columnWidths={[110, 160, 90, 120, 80, 90, 120, 80, 90, 120, 80, 80, 80, 80, 80, 80]} />
            </div>
          </Section>

          <Section title="机构与达人对产品的销售贡献" icon={<Users className="w-4 h-4 text-indigo-500" />}>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
               <div className="px-6 py-4 bg-slate-50 border-b border-slate-100 flex items-center space-x-8">
                  <Select label="合作机构" value={localAgencyFilter} options={['全部机构', ...AGENCY_LIST]} onChange={setLocalAgencyFilter} />
               </div>
               
               <div className="flex flex-col gap-6 p-6 border-b border-slate-100 bg-white">
                 <div className="bg-slate-50/30 p-4 rounded-xl border border-slate-100 h-[320px] flex flex-col overflow-hidden">
                   <h4 className="text-[12px] font-bold text-slate-600 mb-4 flex items-center"><PieChart className="w-4 h-4 mr-2 text-indigo-500" /> 各机构GMV贡献占比</h4>
                   <div className="flex-1 overflow-hidden">
                    <Table 
                      headers={['机构', 'GMV', 'GMV贡献占比', 'GMV环比', 'GMV同比']} 
                      rows={agencyContributionData.map(d => [
                        <span className="font-bold text-slate-800">{d.name}</span>, 
                        formatNumber(d.value), 
                        <span className="text-blue-600 font-bold">{d.ratio}</span>,
                        <span className="text-rose-500">↑ 4.2%</span>,
                        <span className="text-rose-500">↑ 8.1%</span>
                      ])} 
                      pageSize={5}
                    />
                   </div>
                 </div>
                 <div className="bg-slate-50/30 p-4 rounded-xl border border-slate-100 h-[380px]">
                   <h4 className="text-[12px] font-bold text-slate-600 mb-6 flex items-center">
                     <BarChart3 className="w-4 h-4 mr-2 text-indigo-500" /> 
                     各机构GMV趋势
                   </h4>
                   <div className="h-[290px]">
                     <StackedChart data={agencyTrendData} keys={AGENCY_LIST} />
                   </div>
                 </div>
               </div>

               <div className="p-6 border-b border-slate-100 bg-white">
                 <div className="bg-slate-50/30 p-6 rounded-xl border border-slate-100 h-[400px]">
                   <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                     <h4 className="text-[12px] font-bold text-slate-600 flex items-center">
                       <LineChart className="w-4 h-4 mr-2 text-emerald-500" /> 
                       各机构 GMV & ROI 走势分析
                     </h4>
                     <div className="flex items-center space-x-4">
                        <MultiSelect 
                          label="机构" 
                          options={['全部', ...AGENCY_LIST]} 
                          selectedValues={selectedRoiAgencies} 
                          onChange={setSelectedRoiAgencies} 
                        />
                     </div>
                   </div>
                   <div className="h-[310px]">
                     <TrendChartComp 
                       data={agencyRoiTrendData} 
                       keys={[
                         ...(selectedRoiAgencies.includes('全部') ? AGENCY_LIST : selectedRoiAgencies).map(a => `${a} GMV`),
                         ...(selectedRoiAgencies.includes('全部') ? AGENCY_LIST : selectedRoiAgencies).map(a => `${a} ROI`)
                       ]}
                       barKeys={(selectedRoiAgencies.includes('全部') ? AGENCY_LIST : selectedRoiAgencies).map(a => `${a} GMV`)}
                       stackBars={false}
                     />
                   </div>
                 </div>
               </div>
               
               <div className="px-6 py-3 bg-slate-50/50 border-b border-slate-100 flex flex-wrap items-center gap-6">
                  <div className="flex items-center space-x-2">
                    <Filter size={14} className="text-slate-400" />
                    <span className="text-[12px] font-bold text-slate-500">表格筛选:</span>
                  </div>
                  <MultiSelect label="机构" options={['全部', ...AGENCY_LIST]} selectedValues={tableAgencyFilters} onChange={setTableAgencyFilters} />
                  <MultiSelect label="达人" options={['全部', ...INFLUENCER_LIST]} selectedValues={tableInfluencerFilters} onChange={setTableInfluencerFilters} />
               </div>
               <Table headers={agencyHeaders} rows={agencyRows} pageSize={10} stickyCount={4} columnWidths={[100, 100, 100, 120, 100, 100, 100, 90, 90, 90]} />
            </div>
          </Section>

          <Section title="新老客GMV对比" icon={<UserCheck className="w-4 h-4 text-emerald-500" />}>
              <div className="space-y-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
                  <MetricCard label="首购支付GMV" value={815620} yoy="↑ 10.5%" mom="↑ 8.2%" />
                  <MetricCard label="复购支付GMV" value={439180} yoy="↑ 15.2%" mom="↑ 12.1%" />
                  <MetricCard label="首购率" value="65.0%" labelColorClass="text-emerald-600" />
                  <MetricCard label="复购率" value="35.0%" labelColorClass="text-blue-600" />
                </div>
                <div className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 h-[380px]">
                  <h4 className="text-[13px] font-bold text-slate-700 mb-6 flex items-center"><LineChart className="w-4 h-4 mr-2 text-emerald-500" />新老客GMV趋势分析</h4>
                  <div className="flex-1 h-[290px]"><TrendChartComp data={customerTrendData} keys={['首购支付GMV', '复购支付GMV', '首购率', '复购率']} barKeys={['首购支付GMV', '复购支付GMV']} /></div>
                </div>
              </div>
          </Section>

          <Section title="引流路径价值分析" icon={<Share2 className="w-4 h-4 text-purple-500" />}>
             <div className="space-y-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {drainageData.map((d, i) => (
                    <div key={i} onClick={() => setActiveDrainageMetric(d.name)} className={`cursor-pointer transition-all ${activeDrainageMetric === d.name ? 'ring-2 ring-blue-500 ring-offset-2 rounded-xl scale-[1.02] shadow-md' : 'hover:bg-slate-50'}`}>
                      <MetricCard label={d.name} value={d.value} mom={d.mom} yoy={d.yoy} labelColorClass={activeDrainageMetric === d.name ? 'text-blue-600 font-bold' : undefined} />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-slate-50">
                  <div className="lg:col-span-4 bg-slate-50/50 p-6 rounded-xl border border-slate-100 h-[400px]">
                    <DistChart data={drainageData} title="各路径GMV占比" />
                  </div>
                  <div className="lg:col-span-8 bg-slate-50/50 p-6 rounded-xl border border-slate-100 h-[400px]">
                    <h4 className="text-[13px] font-bold text-slate-700 mb-6 flex items-center"><BarChart4 className="w-4 h-4 mr-2 text-blue-500" />各引流路径GMV时序走势对比</h4>
                    <div className="flex-1 h-[310px]"><TrendChartComp data={drainageTrendData} keys={['直播间直接GMV', '看后搜GMV', '店铺页GMV', '其他GMV']} barKeys={['直播间直接GMV', '看后搜GMV', '店铺页GMV', '其他GMV']} /></div>
                  </div>
                </div>
             </div>
          </Section>
        </div>
      )}

      {activeTab === 'content' && (
        <div className="space-y-6 animate-in fade-in duration-500">
           <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">{contentSummary.map((m, i) => <MetricCard key={i} {...m} />)}</div>
           <Section title="爆款素材精细化标签分析" icon={<Star className="w-4 h-4 text-amber-500" />}>
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-100 bg-white">
                   <div className="lg:col-span-5 p-8 border-r border-slate-50 bg-slate-50/20">
                      <div className="flex items-center space-x-2 mb-6"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div><span className="text-[12px] font-bold text-slate-700">ABC等级素材分布占比</span></div>
                      <div className="h-[280px]"><DistChart data={[{ name: 'A级', value: explosiveBreakdown.A }, { name: 'B级', value: explosiveBreakdown.B }, { name: 'C级', value: explosiveBreakdown.C }]} /></div>
                   </div>
                   <div className="lg:col-span-7 p-8 flex flex-col justify-center space-y-8 relative">
                      <div className="space-y-2">
                         <div className="flex justify-between items-end">
                            <span className="text-[11px] font-bold text-blue-600 flex items-center group/tip relative cursor-help">
                               A级 - 爆款核心
                               <Info size={10} className="ml-1 text-blue-300" />
                               <div className="absolute bottom-full left-0 mb-2 hidden group-hover/tip:block z-50 w-64 p-3 bg-slate-900/95 backdrop-blur-md text-white text-[10px] rounded-lg shadow-2xl border border-white/10 leading-relaxed">
                                  素材等级评估标准：<br/>
                                  <span className="text-blue-400 font-bold">A级：</span>千川单计划GMV &gt; 10w<br/>
                                  <span className="text-slate-400 font-bold">(单月累计，隔月不继续累计)</span>
                               </div>
                            </span>
                            <span className="text-[15px] font-black text-slate-800">{explosiveBreakdown.A}条</span>
                         </div>
                         <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${(explosiveBreakdown.A / totalMaterialCount * 100)}%` }}></div></div>
                      </div>
                      <div className="space-y-2">
                         <div className="flex justify-between items-end">
                            <span className="text-[11px] font-bold text-amber-500 flex items-center group/tip relative cursor-help">
                               B级 - 爆款潜力
                               <Info size={10} className="ml-1 text-amber-300" />
                               <div className="absolute bottom-full left-0 mb-2 hidden group-hover/tip:block z-50 w-64 p-3 bg-slate-900/95 backdrop-blur-md text-white text-[10px] rounded-lg shadow-2xl border border-white/10 leading-relaxed">
                                  素材等级评估标准：<br/>
                                  <span className="text-amber-400 font-bold">B级：</span>千川单计划GMV &gt; 5w<br/>
                                  <span className="text-slate-400 font-bold">(单月累计，隔月不继续累计)</span>
                               </div>
                            </span>
                            <span className="text-[15px] font-black text-slate-800">{explosiveBreakdown.B}条</span>
                         </div>
                         <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-amber-500 rounded-full" style={{ width: `${(explosiveBreakdown.B / totalMaterialCount * 100)}%` }}></div></div>
                      </div>
                      <div className="space-y-2">
                         <div className="flex justify-between items-end">
                            <span className="text-[11px] font-bold text-slate-400 flex items-center group/tip relative cursor-help">
                               C级 - 爆款基础
                               <Info size={10} className="ml-1 text-slate-300" />
                               <div className="absolute bottom-full left-0 mb-2 hidden group-hover/tip:block z-50 w-64 p-3 bg-slate-900/95 backdrop-blur-md text-white text-[10px] rounded-lg shadow-2xl border border-white/10 leading-relaxed">
                                  素材等级评估标准：<br/>
                                  <span className="text-slate-200 font-bold">C级：</span>千川单计划GMV &gt; 1w<br/>
                                  <span className="text-slate-400 font-bold">(单月累计，隔月不继续累计)</span>
                               </div>
                            </span>
                            <span className="text-[15px] font-black text-slate-800">{explosiveBreakdown.C}条</span>
                         </div>
                         <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-slate-400 rounded-full" style={{ width: `${(explosiveBreakdown.C / totalMaterialCount * 100)}%` }}></div></div>
                      </div>
                   </div>
                </div>
                <Table headers={tagMetricHeaders} rows={tagMetricRows} pageSize={10} />
              </div>
           </Section>
        </div>
      )}

      {activeTab === 'influencer' && (
        <div className="animate-in fade-in duration-500">
          <Section title="达人业绩产出 TOP 20 名单" icon={<Award className="w-4 h-4 text-amber-500" />}>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[600px]">
                <HorizontalChart title="达人GMV TOP 20" data={influencerGmvData} dataKey="GMV" color="#3b82f6" />
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[600px]">
                <HorizontalChart title="达人GSV TOP 20" data={influencerGsvData} dataKey="GSV" color="#10b981" />
              </div>
            </div>
          </Section>
        </div>
      )}

      {activeTab === 'finance' && (
        <div className="space-y-8 animate-in fade-in duration-500">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
             {financeMetrics.map((m, i) => <MetricCard key={i} {...m} />)}
           </div>
           <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]"><DistChart title="预算项目分布构成" data={budgetItems} /></div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center"><Activity className="w-4 h-4 mr-2 text-emerald-500" />费用支出明细分析</h3>
                <Table 
                  headers={['费用项', '金额', '具体金额', '占比']} 
                  rows={budgetItems.map(item => [
                    item.name, 
                    formatNumber(item.value), 
                    item.value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), 
                    <span className="text-blue-600 font-bold">{item.ratio}</span>
                  ])} 
                  pageSize={6} 
                />
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default ShortVideoCart;
