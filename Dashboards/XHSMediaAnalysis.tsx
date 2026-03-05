
import React, { useState, useMemo } from 'react';
import { MetricCard, FilterBar, Select, Table, Section, SegmentedControl, formatNumber, SearchableMultiSelect } from '../components/SharedUI';
import { TrendChart, SimpleBarChart } from '../components/Charts';
import { BRANDS } from '../constants';
import { 
  BookOpen, 
  TrendingUp, 
  ShoppingCart, 
  Users, 
  Zap, 
  Award, 
  DollarSign, 
  Activity, 
  BarChart3, 
  Search, 
  Filter,
  LineChart,
  UserPlus,
  Target,
  FileText,
  Star,
  BarChart,
  GitFork,
  Layers
} from 'lucide-react';

const XHSMediaAnalysis: React.FC = () => {
  // 全局筛选器状态
  const [granularity, setGranularity] = useState('月');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-02-28');
  const [brand, setBrand] = useState('红之');

  // 各模块活跃指标切换
  const [activeSummaryMetric, setActiveSummaryMetric] = useState('总消耗');
  const [activeDeliveryMetric, setActiveDeliveryMetric] = useState('投放金额');
  const [activeGalaxyMetric, setActiveGalaxyMetric] = useState('全店成交GMV');

  // 局部多选筛选器状态 (模块顶部)
  const [trendCategories, setTrendCategories] = useState<string[]>(['洁面', '卸妆', '面霜']);
  const [deliveryCategories, setDeliveryCategories] = useState<string[]>(['全部']);
  const [deliveryInfluencers, setDeliveryInfluencers] = useState<string[]>(['全部']);
  const [deliveryNoteTypes, setDeliveryNoteTypes] = useState<string[]>(['全部']); // 新增：笔记类型筛选

  // 达人投放明细表专属筛选器状态
  const [tableCategories, setTableCategories] = useState<string[]>(['全部']);
  const [tableInfluencers, setTableInfluencers] = useState<string[]>(['全部']);
  const [tableNoteTypes, setTableNoteTypes] = useState<string[]>(['全部']);

  // 模拟选项数据
  const categoryOptions = ['全部', '洁面', '卸妆', '面霜', '精华液', '面膜', '眼霜'];
  const influencerOptions = ['全部', '毕竟我棒极了', '橘子好甜', '娜娜超爱买~', '养心殿胖橘猫', '锅巴真好吃', '枕枕枕头', '美妆博主M', '种草达人A'];
  const noteTypeOptions = ['全部', '图文', '视频'];
  const levelOptions = ['S级', 'A级', 'B级', 'C级'];

  /**
   * 通用趋势数据生成逻辑
   */
  const generateTrendData = (metric: string | string[]) => {
    const data = [];
    const count = granularity === '日' ? 14 : granularity === '周' ? 8 : 12;
    const metrics = Array.isArray(metric) ? metric : [metric];
    
    for (let i = 1; i <= count; i++) {
      let label = granularity === '日' ? `02-${i.toString().padStart(2, '0')}` : granularity === '周' ? `第${i}周` : `2026-${i.toString().padStart(2, '0')}`;

      const row: any = { name: label };
      metrics.forEach(m => {
        const isRate = m.includes('率') || m.includes('CTR') || m.includes('ROI') || m.includes('进度');
        const isCost = m.includes('成本') || m.includes('CPC') || m.includes('CPE') || m.includes('CPM');
        let baseVal;
        if (isRate) baseVal = Math.random() * 5 + 2;
        else if (isCost) baseVal = Math.random() * 20 + 5;
        else baseVal = Math.random() * 500000 + 100000;
        row[m] = parseFloat(baseVal.toFixed(2));
      });
      data.push(row);
    }
    return data;
  };

  /**
   * 生成多品类趋势数据
   */
  const generateCategoryTrendData = (cats: string[]) => {
    const data = [];
    const count = granularity === '日' ? 14 : granularity === '周' ? 8 : 12;
    const activeCats = cats.includes('全部') ? categoryOptions.filter(c => c !== '全部') : cats;

    for (let i = 1; i <= count; i++) {
      let label = granularity === '日' ? `02-${i.toString().padStart(2, '0')}` : granularity === '周' ? `第${i}周` : `2026-${i.toString().padStart(2, '0')}`;
      const row: any = { name: label };
      activeCats.forEach(cat => {
        row[cat] = parseFloat((Math.random() * 200000 + 50000).toFixed(2));
      });
      data.push(row);
    }
    return data;
  };

  // 模块1：指标汇总分析
  const summaryMetrics = [
    { label: '总消耗', value: 1650000, yoy: '↑ 12.5%', mom: '↑ 8.4%', budget: 2000000, completion: 82.5 },
    { 
      label: '达人消耗', 
      value: 850000, 
      yoy: '↑ 15.2%', 
      mom: '↑ 10.1%', 
      budget: 1000000, 
      completion: 85.0,
      secondaryMetrics: [
        { label: '达人报价', value: 720000, colorClass: 'text-slate-600' },
        { label: '服务费', value: 130000, colorClass: 'text-slate-600' }
      ]
    },
    { 
      label: '投流效果消耗', 
      value: 800000, 
      yoy: '↑ 9.8%', 
      mom: '↑ 6.5%', 
      budget: 1000000, 
      completion: 80.0,
      secondaryMetrics: [
        { label: '信息流消耗', value: 520000, colorClass: 'text-blue-600' },
        { label: '搜索消耗', value: 280000, colorClass: 'text-indigo-600' }
      ]
    },
    { label: '小红星成交GMV', value: 4125800, yoy: '↑ 20.1%', mom: '↑ 12.4%', labelColorClass: 'text-rose-600 font-bold' }
  ];

  // 模块2：品类费用对比数据
  const categoryCompareData = useMemo(() => {
    return categoryOptions.filter(c => c !== '全部').map(cat => ({
      name: cat,
      '消耗费用': Math.floor(Math.random() * 500000 + 100000)
    }));
  }, []);

  // 模块3：投放分析指标
  const deliveryMetrics = [
    { label: '达人数量', value: 68, yoy: '↑ 12%', mom: '↑ 5%' },
    { label: '投放金额', value: 850000, yoy: '↑ 15.2%', mom: '↑ 10.1%' },
    { label: '曝光', value: 12540000, yoy: '↑ 18.4%', mom: '↑ 12.1%' },
    { label: '阅读', value: 2450000, yoy: '↑ 14.2%', mom: '↑ 9.5%' },
    { label: '阅读UV', value: 1850000, yoy: '↑ 11.8%', mom: '↑ 8.2%' },
    { label: '互动量', value: 125400, yoy: '↑ 22.1%', mom: '↑ 15.4%' },
    { label: 'CTR', value: '8.52%', yoy: '↑ 0.5%', mom: '↑ 0.2%', labelColorClass: 'text-blue-600' },
    { label: 'CPC', value: 0.65, yoy: '↘ 0.05', mom: '↘ 0.02' },
    { label: 'CPE', value: 6.78, yoy: '↘ 0.42', mom: '↘ 0.15' },
    { label: 'CPM', value: 67.8, yoy: '↘ 5.2', mom: '↘ 2.1' },
    { label: '进店UV', value: 42500, yoy: '↑ 15.8%', mom: '↑ 10.5%' },
    { label: '进店成本', value: 20.0, yoy: '↘ 1.5', mom: '↘ 0.8', labelColorClass: 'text-emerald-600 font-bold' },
  ];

  // 达人投放明细表数据
  const deliveryDetailHeaders = [
    '下载时间', '实际发布档期', '对接人', '达人昵称', '达人量级', '合作产品(主)', '合作产品(次)', '内容大类', '内容细类(封面)', '内容主题(方向)', 
    '人群词', '品类词', '场景词', '笔记ID', '总费用', '达人费用', '投流费用', '曝光量', '阅读量', '互动量', 
    '自然曝光量', '自然阅读量', '推广曝光量', '推广阅读量', 'CTR', 'CPC', '进店UV', 'CPUV', '笔记类型'
  ];

  const deliveryDetailRowsRaw = useMemo(() => {
    const rows = [];
    const influencers = ['毕竟我棒极了', '橘子好甜', '娜娜超爱买~', '养心殿胖橘猫', '锅巴真好吃', '枕枕枕头'];
    const products = ['白嘟嘟卸妆膏', '小亲净洗面奶', '不纠结卸妆油'];
    const categories = ['卸妆', '洁面', '卸妆'];
    const noteTypes = ['图文', '视频', '图文', '图文', '视频', '视频'];
    const users = ['@刘铧茵', '@陈静怡'];
    
    for(let i = 0; i < 50; i++) {
      const inf = influencers[i % influencers.length];
      const prod = products[i % products.length];
      const cat = categories[i % categories.length];
      const type = noteTypes[i % noteTypes.length];
      const level = levelOptions[i % levelOptions.length];

      rows.push({
        downloadTime: '2026/02/15',
        schedule: `2026/1/${(i % 28) + 1}`,
        handler: users[i % 2],
        influencer: inf,
        level: level,
        productMain: prod,
        productSub: '/',
        categoryMain: '艺人类',
        categorySub: '内容封面',
        theme: '内容主题',
        crowdWord: '核心人群',
        categoryWord: cat, // 品类词
        sceneWord: '场景词',
        noteId: `6954f3fd${i}0002202`,
        totalFee: 5000 + i * 100,
        infFee: 3000 + i * 50,
        adsFee: 2000 + i * 50,
        exposure: 120000 + i * 1000,
        reading: 85000 + i * 500,
        interaction: 4200 + i * 100,
        natureExposure: 80000,
        natureReading: 60000,
        adsExposure: 40000,
        adsReading: 25000,
        ctr: '7.12%',
        cpc: '0.06',
        uv: 1200,
        cpuv: '4.17',
        noteType: type
      });
    }
    return rows;
  }, []);

  // 明细表过滤逻辑
  const filteredDeliveryDetailRows = useMemo(() => {
    return deliveryDetailRowsRaw.filter(row => {
      const categoryMatch = tableCategories.includes('全部') || tableCategories.includes(row.categoryWord);
      const influencerMatch = tableInfluencers.includes('全部') || tableInfluencers.includes(row.influencer);
      const noteTypeMatch = tableNoteTypes.includes('全部') || tableNoteTypes.includes(row.noteType);
      return categoryMatch && influencerMatch && noteTypeMatch;
    }).map(row => [
      row.downloadTime, row.schedule, row.handler, row.influencer, 
      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${row.level === 'S级' ? 'bg-rose-100 text-rose-600' : row.level === 'A级' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>{row.level}</span>,
      row.productMain, row.productSub, row.categoryMain, row.categorySub, row.theme,
      row.crowdWord, row.categoryWord, row.sceneWord, row.noteId, formatNumber(row.totalFee), formatNumber(row.infFee), formatNumber(row.adsFee),
      formatNumber(row.exposure), formatNumber(row.reading), formatNumber(row.interaction), formatNumber(row.natureExposure), formatNumber(row.natureReading), formatNumber(row.adsExposure), formatNumber(row.adsReading),
      row.ctr, row.cpc, formatNumber(row.uv), row.cpuv, row.noteType
    ]);
  }, [deliveryDetailRowsRaw, tableCategories, tableInfluencers, tableNoteTypes]);

  // 模块4：淘宝星河数据指标
  const galaxyMetrics = [
    { label: '阅读UV', value: 1850000, yoy: '↑ 11.8%', mom: '↑ 8.2%' },
    { label: '手淘搜索UV', value: 425000, yoy: '↑ 15.4%', mom: '↑ 10.2%' },
    { label: '手淘曝光UV', value: 985000, yoy: '↑ 12.1%', mom: '↑ 8.5%' },
    { label: '进店UV', value: 125400, yoy: '↑ 14.5%', mom: '↑ 9.2%' },
    { label: '店铺新客UV', value: 85400, yoy: '↑ 10.4%', mom: '↑ 6.1%' },
    { label: '新客成交GMV', value: 2458000, yoy: '↑ 18.2%', mom: '↑ 12.5%', labelColorClass: 'text-blue-600' },
    { label: '全店成交GMV', value: 4125800, yoy: '↑ 20.1%', mom: '↑ 12.4%', labelColorClass: 'text-rose-600 font-bold' },
    { label: '全店成交UV', value: 12500, yoy: '↑ 11.2%', mom: '↑ 7.8%' },
    { label: '任务商品成交GMV', value: 1850000, yoy: '↑ 15.1%', mom: '↑ 9.4%' },
    { label: '任务商品新客成交GMV', value: 985000, yoy: '↑ 13.2%', mom: '↑ 8.8%' },
    { label: '非任务商品成交GMV', value: 2275800, yoy: '↑ 24.1%', mom: '↑ 16.5%' },
  ];

  // 淘宝星河明细表
  const galaxyTableHeaders = [
    '时间', '阅读UV', '手淘搜索UV', '手淘曝光UV', '进店UV', '店铺新客UV', '新客成交GMV', '全店成交GMV', '全店成交UV', '任务商品成交GMV', '任务商品新客成交GMV', '非任务商品成交GMV'
  ];

  const galaxyTableRows = useMemo(() => {
    const data = [];
    const count = granularity === '日' ? 14 : granularity === '周' ? 8 : 12;
    for (let i = 1; i <= count; i++) {
      let label = granularity === '日' ? `02-${i.toString().padStart(2, '0')}` : granularity === '周' ? `2026 第${i}周` : `2026-${i.toString().padStart(2, '0')}`;
      data.push([
        <span className="font-bold text-slate-800">{label}</span>,
        formatNumber(Math.random() * 500000 + 100000),
        formatNumber(Math.random() * 100000 + 20000),
        formatNumber(Math.random() * 200000 + 50000),
        formatNumber(Math.random() * 50000 + 10000),
        formatNumber(Math.random() * 30000 + 5000),
        formatNumber(Math.random() * 800000 + 200000),
        formatNumber(Math.random() * 1500000 + 500000),
        formatNumber(Math.random() * 5000 + 1000),
        formatNumber(Math.random() * 600000 + 100000),
        formatNumber(Math.random() * 30000 + 50000),
        formatNumber(Math.random() * 400000 + 100000)
      ]);
    }
    return data;
  }, [granularity]);

  return (
    <div className="space-y-6 pb-12">
      <FilterBar>
        <SegmentedControl 
          label="时间粒度" 
          options={['日', '周', '月', '季', '半年', '年', '自定义']} 
          value={granularity} 
          onChange={setGranularity} 
        />
        <div className="flex items-center space-x-2">
          <label className="text-[12px] font-bold text-slate-500">周期范围</label>
          <div className="flex items-center bg-white border border-slate-200 rounded-lg px-2 h-8">
            <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="text-[11px] font-bold text-slate-700 outline-none bg-transparent" />
            <span className="mx-1 text-slate-300">-</span>
            <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="text-[11px] font-bold text-slate-700 outline-none bg-transparent" />
          </div>
        </div>
        <Select label="品牌" value={brand} options={BRANDS} onChange={setBrand} />
      </FilterBar>

      {/* 模块1：指标汇总分析 */}
      <Section title="指标汇总分析" icon={<TrendingUp className="w-4 h-4 text-blue-500" />}>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {summaryMetrics.map((m, i) => (
              <MetricCard key={i} {...m} />
            ))}
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-8">
            {/* 主指标趋势 */}
            <div>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                  <LineChart className="w-4 h-4 mr-2 text-blue-500" />
                  指标趋势走势分析
                </h4>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
                  {summaryMetrics.map(m => (
                    <button 
                      key={m.label} 
                      onClick={() => setActiveSummaryMetric(m.label)}
                      className={`px-4 py-1.5 text-[11px] font-bold rounded-lg transition-all ${activeSummaryMetric === m.label ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-[300px]">
                <TrendChart data={generateTrendData(activeSummaryMetric)} keys={[activeSummaryMetric]} />
              </div>
            </div>

            {/* 效果投放拆分趋势 */}
            <div className="pt-8 border-t border-slate-100">
               <h4 className="text-[13px] font-bold text-slate-700 flex items-center mb-6">
                 <GitFork className="w-4 h-4 mr-2 text-indigo-500" />
                 投放效果消耗拆分趋势 (信息流 vs 搜索)
               </h4>
               <div className="h-[300px]">
                  <TrendChart 
                    data={generateTrendData(['信息流消耗', '搜索消耗'])} 
                    keys={['信息流消耗', '搜索消耗']} 
                    showLabels={false}
                  />
               </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 模块2：品类费用分析 */}
      <Section title="品类费用分析" icon={<DollarSign className="w-4 h-4 text-emerald-500" />}>
        <div className="space-y-8">
          {/* 品类费用对比 */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h4 className="text-[13px] font-bold text-slate-700 flex items-center mb-6">
              <BarChart className="w-4 h-4 mr-2 text-blue-500" />
              品类费用对比 (周期内汇总消耗)
            </h4>
            <div className="h-[280px]">
              <SimpleBarChart data={categoryCompareData} dataKey="消耗费用" color="#10b981" />
            </div>
          </div>

          {/* 品类费用趋势 */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[450px]">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                <LineChart className="w-4 h-4 mr-2 text-emerald-500" />
                品类费用趋势 (多品类时序对比)
              </h4>
              <SearchableMultiSelect 
                label="趋势对比品类" 
                options={categoryOptions.filter(o => o !== '全部')} 
                selectedValues={trendCategories} 
                onChange={setTrendCategories}
                placeholder="搜索并勾选品类进行对比..."
              />
            </div>
            <div className="h-[350px]">
              <TrendChart 
                data={generateCategoryTrendData(trendCategories)} 
                keys={trendCategories.includes('全部') ? categoryOptions.filter(o => o !== '全部') : trendCategories} 
                showLabels={false}
              />
            </div>
          </div>
        </div>
      </Section>

      {/* 模块3：投放分析 */}
      <Section title="投放分析" icon={<Zap className="w-4 h-4 text-amber-500" />}>
        <div className="space-y-6">
          {/* 投放维度筛选 - 新增笔记类型 */}
          <div className="flex items-center space-x-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
            <div className="flex items-center space-x-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[12px] font-bold text-slate-500">投放维度筛选:</span>
            </div>
            <SearchableMultiSelect label="品类" options={categoryOptions} selectedValues={deliveryCategories} onChange={setDeliveryCategories} placeholder="搜索品类..." />
            <SearchableMultiSelect label="达人" options={influencerOptions} selectedValues={deliveryInfluencers} onChange={setDeliveryInfluencers} placeholder="搜索达人昵称..." />
            <SearchableMultiSelect label="笔记类型" options={noteTypeOptions} selectedValues={deliveryNoteTypes} onChange={setDeliveryNoteTypes} placeholder="搜索笔记类型..." />
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {deliveryMetrics.map((m, i) => (
              <MetricCard key={i} {...m} />
            ))}
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                  <BarChart3 className="w-4 h-4 mr-2 text-amber-500" />
                  投放效能趋势分析
                </h4>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner overflow-x-auto no-scrollbar max-w-full">
                  {deliveryMetrics.map(m => (
                    <button 
                      key={m.label} 
                      onClick={() => setActiveDeliveryMetric(m.label)}
                      className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all whitespace-nowrap ${activeDeliveryMetric === m.label ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
             </div>
             <div className="h-[300px]">
               <TrendChart data={generateTrendData(activeDeliveryMetric)} keys={[activeDeliveryMetric]} />
             </div>
          </div>

          {/* 达人投放明细表 - 新增标题栏筛选器 */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-8">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center">
                <FileText className="w-4 h-4 mr-2 text-blue-500" />
                <span className="text-[13px] font-bold text-slate-700">达人投放明细表</span>
              </div>
              <div className="flex flex-wrap items-center gap-3 bg-white/50 p-1 rounded-lg border border-slate-200 shadow-inner">
                <SearchableMultiSelect label="品类" options={categoryOptions} selectedValues={tableCategories} onChange={setTableCategories} placeholder="筛选品类..." />
                <SearchableMultiSelect label="达人" options={influencerOptions} selectedValues={tableInfluencers} onChange={setTableInfluencers} placeholder="筛选达人..." />
                <SearchableMultiSelect label="笔记类型" options={noteTypeOptions} selectedValues={tableNoteTypes} onChange={setTableNoteTypes} placeholder="筛选笔记类型..." />
              </div>
            </div>
            <Table 
              headers={deliveryDetailHeaders} 
              rows={filteredDeliveryDetailRows} 
              pageSize={8} 
              stickyCount={4}
              columnWidths={[100, 110, 80, 120, 80, 140, 100, 80, 100, 150, 100, 80, 80, 150, 100, 100, 100, 100, 100, 100, 100, 100, 100, 100, 80, 80, 100, 80, 100]}
            />
          </div>
        </div>
      </Section>

      {/* 模块4：淘宝星河数据分析 */}
      <Section title="淘宝星河数据分析" icon={<Star className="w-4 h-4 text-purple-500" />}>
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {galaxyMetrics.map((m, i) => (
              <MetricCard key={i} {...m} />
            ))}
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                  <LineChart className="w-4 h-4 mr-2 text-purple-500" />
                  淘宝星河全链路转化趋势
                </h4>
                <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner overflow-x-auto no-scrollbar max-w-full">
                  {galaxyMetrics.map(m => (
                    <button 
                      key={m.label} 
                      onClick={() => setActiveGalaxyMetric(m.label)}
                      className={`px-3 py-1.5 text-[10px] font-bold rounded-lg transition-all whitespace-nowrap ${activeGalaxyMetric === m.label ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
             </div>
             <div className="h-[350px]">
               <TrendChart data={generateTrendData(activeGalaxyMetric)} keys={[activeGalaxyMetric]} />
             </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mt-6">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
                <FileText className="w-4 h-4 mr-2 text-purple-500" />
                <span className="text-[13px] font-bold text-slate-700">淘宝星河全链路明细表</span>
            </div>
            <Table 
              headers={galaxyTableHeaders} 
              rows={galaxyTableRows} 
              pageSize={10} 
              stickyCount={1}
              columnWidths={[120, 100, 100, 100, 100, 100, 120, 120, 100, 120, 120, 120]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
};

export default XHSMediaAnalysis;
