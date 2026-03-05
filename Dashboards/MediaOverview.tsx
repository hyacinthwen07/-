
import React, { useState, useMemo } from 'react';
import { MetricCard, FilterBar, Select, Table, Section, SegmentedControl, formatNumber, MultiSelect } from '../components/SharedUI';
import { TrendChart, DistributionChart, FunnelChart, COLORS, StackedBarChart } from '../components/Charts';
import { BRANDS, PRODUCT_LINES } from '../constants';
import { 
  Calendar as CalendarIcon, 
  TrendingUp, 
  Search, 
  PieChart, 
  Activity, 
  DollarSign, 
  Users, 
  ArrowRightLeft, 
  FileText, 
  Database,
  Cloud,
  ExternalLink,
  Target,
  Filter,
  BarChart3,
  ShoppingCart,
  Compass,
  BookOpen,
  Zap,
  LineChart
} from 'lucide-react';

const MediaOverview: React.FC = () => {
  const [granularity, setGranularity] = useState('月');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-02-28');
  const [brand, setBrand] = useState('红之');

  // 各模块趋势图活动指标状态
  const [activeExpenseMetric, setActiveExpenseMetric] = useState('媒介总费用');
  const [activeCloudSearchMetric, setActiveCloudSearchMetric] = useState('品牌搜索次数');
  const [activeCloudKeywordMetric, setActiveCloudKeywordMetric] = useState('品牌词搜索人数');
  const [activeCompassMetric, setActiveCompassMetric] = useState('全店搜索结果曝光人数');
  const [activeCategoryWordMetric, setActiveCategoryWordMetric] = useState('搜索结果曝光人数');
  const [activeXhsMetric, setActiveXhsMetric] = useState('聚光进店UV');

  // 局部筛选状态：分品消耗情况
  const [localProducts, setLocalProducts] = useState(['全部']);
  const [localPlatforms, setLocalPlatforms] = useState(['全部']);
  const [localExpenseTypes, setLocalExpenseTypes] = useState(['全部']);

  // 局部筛选状态：抖店罗盘大类目词
  const [categoryWord, setCategoryWord] = useState('卸妆油');

  /**
   * 通用趋势数据生成逻辑
   */
  const generateTrendData = (metric: string) => {
    const data = [];
    const count = granularity === '日' ? 14 : granularity === '周' ? 8 : 12;
    const isRate = metric.includes('率') || metric.includes('ROI') || metric.includes('占比') || metric.includes('进度');
    
    for (let i = 1; i <= count; i++) {
      let label = '';
      if (granularity === '日') label = `02-${i.toString().padStart(2, '0')}`;
      else if (granularity === '周') label = `第${i}周`;
      else label = `2026-${i.toString().padStart(2, '0')}`;

      const baseVal = isRate ? (Math.random() * 5 + 5) : (Math.random() * 500000 + 100000);
      data.push({
        name: label,
        [metric]: parseFloat(baseVal.toFixed(2))
      });
    }
    return data;
  };

  // 1. 费用消耗进度指标
  const budgetMetrics = useMemo(() => {
    const isTuco = brand === 'TUCO';
    const budgetLabel = '预估投放金额';
    const completionLabel = '消耗进度';
    
    return [
      { label: `媒介总费用`, value: 5218500, budget: isTuco ? 6000000 : 50000000, budgetLabel, completion: isTuco ? 87.0 : 10.4, completionLabel, tooltip: isTuco ? 'TUCO 仅关注月度费用执行情况' : '红之年度总计划费用 (手工维护预估值)', labelColorClass: 'text-slate-800 font-black' },
      { label: `抖音总费用`, value: 2850000, budget: isTuco ? 3500000 : 25000000, budgetLabel, completion: isTuco ? 81.4 : 11.4, completionLabel, tooltip: '包含星图、达人及相关投流消耗' },
      { label: `小红书总费用`, value: 1650000, budget: isTuco ? 2000000 : 15000000, budgetLabel, completion: isTuco ? 82.5 : 11.0, completionLabel, tooltip: '包含聚光及小红星相关消耗' },
      { label: `B站总费用`, value: 380000, budget: isTuco ? 450000 : 4000000, budgetLabel, completion: isTuco ? 84.4 : 9.5, completionLabel, tooltip: 'B站商业起飞及合作费用' },
      { label: `硬广总费用`, value: 718500, budget: isTuco ? 500000 : 10000000, budgetLabel, completion: isTuco ? 143.7 : 7.2, completionLabel, tooltip: '包含各平台硬广分拆 (手工维护预估值)', labelColorClass: 'text-orange-600' },
      { label: `短直总费用`, value: isTuco ? '暂无数据' : 1250000, budget: isTuco ? undefined : 12000000, budgetLabel: isTuco ? undefined : budgetLabel, completion: isTuco ? undefined : 10.4, completionLabel: isTuco ? undefined : completionLabel, tooltip: '短视频带货及直播间组合投放费用', labelColorClass: isTuco ? 'text-slate-400' : 'text-indigo-600' }
    ];
  }, [brand]);

  // 2. 分品消耗情况数据定义
  const consumeHeaders = [
    '月份', '产品', '平台', '费用类型', '费用细目', 
    '月度费用消耗', '月度计划预算', '月度消耗进度', 
    '年度费用消耗', '年度计划预算', '年度消耗进度'
  ];
  
  const rawConsumeRows = [
    ['202601', '不纠结卸妆油', '抖音', '种草', '种草', '45.2W', '50W', '90.4%', '540W', '1200W', '45%'],
    ['202601', '不纠结卸妆油', '抖音', '信息流', '投流', '28.5W', '35W', '81.4%', '210W', '800W', '26.3%'],
    ['202601', '不纠结卸妆油', '抖音', '短直', '画梅', '12.4W', '15W', '82.7%', '85W', '300W', '28.3%'],
    ['202601', '白嘟嘟卸妆膏', '抖音', '种草', '种草', '38.2W', '40W', '95.5%', '320W', '800W', '40%'],
    ['202601', '白嘟嘟卸妆膏', '抖音', '信息流', '投流', '15.6W', '20W', '78.0%', '90W', '500W', '18.0%'],
    ['202601', '清洁泥膜', '抖音', '种草', '种草', '22.1W', '25W', '88.4%', '180W', '600W', '30%'],
    ['202601', '清洁泥膜', '抖音', '信息流', '投流', '10.8W', '12W', '90.0%', '75W', '300W', '25%'],
    ['202601', '洁面CP', '抖音', '种草', '种草', '31.5W', '30W', <span className="text-rose-500 font-bold">105.0%</span>, '210W', '400W', '52.5%'],
    ['202601', '洁面CP', '抖音', '信息流', '投流', '12.4W', '15W', '82.7%', '85W', '200W', '42.5%'],
    ['202601', '全品', '抖音', '媒介舆情维护', '舆情', '5.2W', '5W', <span className="text-rose-500 font-bold">104.0%</span>, '45W', '60W', '75%'],
  ];

  const filteredConsumeRows = useMemo(() => {
    return rawConsumeRows.filter(row => {
      const product = row[1] as string;
      const platform = row[2] as string;
      const type = row[3] as string;

      const productMatch = localProducts.includes('全部') || localProducts.includes(product);
      const platformMatch = localPlatforms.includes('全部') || localPlatforms.includes(platform);
      const typeMatch = localExpenseTypes.includes('全部') || localExpenseTypes.includes(type);

      return productMatch && platformMatch && typeMatch;
    });
  }, [localProducts, localPlatforms, localExpenseTypes]);

  const productOptions = ['全部', '不纠结卸妆油', '白嘟嘟卸妆膏', '清洁泥膜', '洁面CP', '全品'];
  const platformOptions = ['全部', '抖音', '小红书', 'B站', '硬广'];
  const expenseTypeOptions = ['全部', '种草', '信息流', '短直', '媒介舆情维护'];

  // 3. 发布排期表格数据生成 (根据截图字段重构)
  const scheduleHeaders = [
    '素材归类', '对接人', '结算方式', '主题', '主页', '达人昵称', '人群美>悦>好>刚', '授权时长', '达人类型', '合作金额', '达人量级', '粉丝数量 (W)', '合作形式', '是否挂车', '计划发布日期', '实际发布时间', '产品', '附带产品', '发布链接', 'tag'
  ];
  
  const scheduleRows = useMemo(() => {
    const categories = ['1月付费合作达人', '2月达人排期', '3月预约合作', 'KOC置换', '内容电商合作'];
    const people = ['张三', '李四', '王五', '陈媒介', '刘媒介'];
    const settlementMethods = ['星图', '私下转账', '合同走账', '置换'];
    const themes = ['洗护好物', '诚意推荐', '沉浸式护肤', '成分党实测', '年度红黑榜', '空瓶分享'];
    const influencers = [
      '酒窝向向', '美妆博主A', '种草达人B', '精致女孩C', '好物搜集官', '生活家小林', '陈思', '小扬', 
      '广东夫妇', '骆王宇', '程十安', '潘雨润', '胜仔', '痞幼', '陈赫'
    ];
    const influencerTypes = ['美妆', '护肤', '生活', '测评', '时尚', '情感'];
    const levels = ['头部', '中坚', '腰部', '尾部', 'KOC'];
    const forms = ['单推伪合集', '合集', '植入', '专场引流', '挂载视频'];
    const products = ['不纠结二代', '小蛮腰洁面', '白嘟嘟卸妆膏', '植萃卸妆油', '刺山柑面膜'];

    const rows = [];
    for (let i = 0; i < 60; i++) {
      const date = new Date(2026, 0, 1 + (i % 60)); // 1-2月日期
      const dateStr = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()}`;
      
      const influencer = influencers[Math.floor(Math.random() * influencers.length)];
      const fanCount = (Math.random() * 50 + 1).toFixed(1);
      const amount = Math.floor(Math.random() * 5000 + 500);

      rows.push([
        categories[Math.floor(Math.random() * categories.length)],
        people[Math.floor(Math.random() * people.length)],
        settlementMethods[Math.floor(Math.random() * settlementMethods.length)],
        themes[Math.floor(Math.random() * themes.length)],
        <a href="https://www.douyin.com/user/MS4w" target="_blank" rel="noreferrer" className="text-blue-500 hover:underline truncate inline-block w-32">https://www.douyin.com/user/MS4w...</a>,
        influencer,
        '', // 人群字段
        '三个月',
        influencerTypes[Math.floor(Math.random() * influencerTypes.length)],
        `¥${amount.toLocaleString()}`,
        levels[Math.floor(Math.random() * levels.length)],
        fanCount,
        forms[Math.floor(Math.random() * forms.length)],
        Math.random() > 0.5 ? '是' : '否',
        dateStr,
        i % 10 === 0 ? '12月延期' : dateStr,
        products[Math.floor(Math.random() * products.length)],
        '', // 附带产品
        '', // 发布链接
        ''  // tag
      ]);
    }
    // 按照计划发布日期降序
    return rows.sort((a, b) => new Date(b[14]).getTime() - new Date(a[14]).getTime());
  }, []);

  const categoryWordOptions = ['卸妆油', '洗面奶', '痘肌洁面', '卸妆膏', '品牌', '红之免洗洗发水', '红之洗发水', '红之泥膜', '红之身体清洁'];

  return (
    <div className="space-y-6">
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

      <Section title="费用消耗进度" icon={<DollarSign className="w-4 h-4 text-emerald-500" />}>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {budgetMetrics.map((m, i) => (
              <div 
                key={i} 
                onClick={() => setActiveExpenseMetric(m.label)}
                className={`cursor-pointer transition-all ${activeExpenseMetric === m.label ? 'ring-2 ring-blue-500 ring-offset-2 rounded-xl' : ''}`}
              >
                <MetricCard {...m} labelColorClass={activeExpenseMetric === m.label ? 'text-blue-600 font-bold' : m.labelColorClass} />
              </div>
            ))}
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                <LineChart className="w-4 h-4 mr-2 text-blue-500" />
                {activeExpenseMetric} 消耗趋势分析
              </h4>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {budgetMetrics.map(m => (
                  <button 
                    key={m.label} 
                    onClick={() => setActiveExpenseMetric(m.label)}
                    className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${activeExpenseMetric === m.label ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
                  >
                    {m.label.replace('总费用', '')}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[300px]">
              <TrendChart data={generateTrendData(activeExpenseMetric)} keys={[activeExpenseMetric]} />
            </div>
          </div>
        </div>
      </Section>

      <div className="flex flex-col gap-8">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col w-full">
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center">
              <FileText className="w-4 h-4 mr-2 text-blue-500" />
              <span className="text-[13px] font-bold text-slate-700">分品消耗情况</span>
            </div>
            
            <div className="flex flex-wrap items-center gap-4 bg-white/50 p-1.5 rounded-lg border border-slate-100 shadow-inner">
              <div className="flex items-center space-x-1 text-slate-400 mr-1">
                <Filter size={12} />
                <span className="text-[10px] font-bold uppercase tracking-wider">局部筛选</span>
              </div>
              <MultiSelect label="产品" options={productOptions} selectedValues={localProducts} onChange={setLocalProducts} />
              <MultiSelect label="平台" options={platformOptions} selectedValues={localPlatforms} onChange={setLocalPlatforms} />
              <MultiSelect label="费用类型" options={expenseTypeOptions} selectedValues={localExpenseTypes} onChange={setLocalExpenseTypes} />
            </div>

            <div className="flex space-x-4 text-[10px] text-slate-400">
              <span className="flex items-center"><Database size={10} className="mr-1"/> 对应年度分月分品预算表</span>
            </div>
          </div>
          <div className="p-0 flex-1">
            <Table headers={consumeHeaders} rows={filteredConsumeRows} pageSize={6} stickyCount={2} columnWidths={[80, 140, 80, 100, 100, 110, 110, 110, 110, 110, 110]} />
          </div>
        </div>

        <Section title="发布排期" icon={<CalendarIcon className="w-4 h-4 text-indigo-500" />}>
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col w-full">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center">
                <CalendarIcon className="w-4 h-4 mr-2 text-indigo-500" />
                <span className="text-[13px] font-bold text-slate-700">发布排期明细表</span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-[10px] text-slate-400 font-bold bg-slate-100 px-2 py-1 rounded">更新状态：近60天排期同步</div>
                <div className="text-[10px] text-blue-600 font-bold">共 {scheduleRows.length} 条记录</div>
              </div>
            </div>
            <div className="p-0 flex-1">
              <Table 
                headers={scheduleHeaders} 
                rows={scheduleRows} 
                pageSize={8} 
                stickyCount={1} 
                columnWidths={[150, 80, 100, 120, 160, 120, 140, 100, 100, 100, 100, 100, 120, 80, 120, 120, 120, 100, 150, 80]} 
              />
            </div>
          </div>
        </Section>
      </div>

      <Section title="抖音流量指标" icon={<TrendingUp className="w-4 h-4 text-blue-600" />}>
        <div className="space-y-10">
          {/* 云图品牌搜索分析 */}
          <div className="space-y-4">
            <h4 className="text-[14px] font-bold text-slate-700 flex items-center">
              <Cloud className="w-4 h-4 mr-2 text-blue-500" /> 云图品牌搜索分析
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              <div onClick={() => setActiveCloudSearchMetric('品牌搜索次数')} className={`cursor-pointer transition-all ${activeCloudSearchMetric === '品牌搜索次数' ? 'ring-2 ring-blue-500 rounded-xl' : ''}`}><MetricCard label="品牌搜索次数" value={1250000} mom="↑ 12.5%" yoy="↑ 18.4%" /></div>
              <div onClick={() => setActiveCloudSearchMetric('品牌搜索人数')} className={`cursor-pointer transition-all ${activeCloudSearchMetric === '品牌搜索人数' ? 'ring-2 ring-blue-500 rounded-xl' : ''}`}><MetricCard label="品牌搜索人数" value={1020000} mom="↑ 8.2%" yoy="↑ 15.2%" /></div>
              <div onClick={() => setActiveCloudSearchMetric('品牌搜索成交人数')} className={`cursor-pointer transition-all ${activeCloudSearchMetric === '品牌搜索成交人数' ? 'ring-2 ring-blue-500 rounded-xl' : ''}`}><MetricCard label="品牌搜索成交人数" value={85000} mom="↑ 5.4%" yoy="↑ 12.1%" /></div>
              <div onClick={() => setActiveCloudSearchMetric('7日长效搜索成交金额')} className={`cursor-pointer transition-all ${activeCloudSearchMetric === '7日长效搜索成交金额' ? 'ring-2 ring-blue-500 rounded-xl' : ''}`}><MetricCard label="7日长效搜索成交金额" value={3502000} mom="↑ 11.8%" yoy="↑ 20.5%" /></div>
              <div onClick={() => setActiveCloudSearchMetric('品牌搜索成交金额')} className={`cursor-pointer transition-all ${activeCloudSearchMetric === '品牌搜索成交金额' ? 'ring-2 ring-blue-500 rounded-xl' : ''}`}><MetricCard label="品牌搜索成交金额" value={2854000} mom="↑ 9.2%" yoy="↑ 14.8%" /></div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[320px]">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[12px] font-bold text-slate-600">{activeCloudSearchMetric} 走势图</span>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {['品牌搜索次数', '品牌搜索人数', '品牌搜索成交人数', '7日长效搜索成交金额', '品牌搜索成交金额'].map(m => (
                    <button key={m} onClick={() => setActiveCloudSearchMetric(m)} className={`px-2 py-0.5 text-[9px] font-bold rounded-md transition-all ${activeCloudSearchMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m.substring(0,4)}</button>
                  ))}
                </div>
              </div>
              <TrendChart data={generateTrendData(activeCloudSearchMetric)} keys={[activeCloudSearchMetric]} />
            </div>
          </div>

          {/* 云图品牌词搜索分析 */}
          <div className="space-y-4">
            <h4 className="text-[14px] font-bold text-slate-700 flex items-center">
              <Target className="w-4 h-4 mr-2 text-indigo-500" /> 云图品牌词搜索分析
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div onClick={() => setActiveCloudKeywordMetric('品牌词搜索人数')} className={`cursor-pointer transition-all ${activeCloudKeywordMetric === '品牌词搜索人数' ? 'ring-2 ring-indigo-500 rounded-xl' : ''}`}><MetricCard label="品牌词搜索人数" value={680000} mom="↑ 7.5%" yoy="↑ 12.1%" /></div>
              <div onClick={() => setActiveCloudKeywordMetric('品牌词搜索成交人数')} className={`cursor-pointer transition-all ${activeCloudKeywordMetric === '品牌词搜索成交人数' ? 'ring-2 ring-indigo-500 rounded-xl' : ''}`}><MetricCard label="品牌词搜索成交人数" value={42000} mom="↑ 10.4%" yoy="↑ 15.8%" /></div>
              <div onClick={() => setActiveCloudKeywordMetric('品牌词搜索成交金额')} className={`cursor-pointer transition-all ${activeCloudKeywordMetric === '品牌词搜索成交金额' ? 'ring-2 ring-indigo-500 rounded-xl' : ''}`}><MetricCard label="品牌词搜索成交金额" value={1650000} mom="↑ 8.8%" yoy="↑ 13.2%" /></div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[320px]">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[12px] font-bold text-slate-600">{activeCloudKeywordMetric} 走势图</span>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {['品牌词搜索人数', '品牌词搜索成交人数', '品牌词搜索成交金额'].map(m => (
                    <button key={m} onClick={() => setActiveCloudKeywordMetric(m)} className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all ${activeCloudKeywordMetric === m ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <TrendChart data={generateTrendData(activeCloudKeywordMetric)} keys={[activeCloudKeywordMetric]} />
            </div>
          </div>

          {/* 抖店罗盘流量 */}
          <div className="space-y-6">
            <h4 className="text-[14px] font-bold text-slate-700 flex items-center">
              <Compass className="w-4 h-4 mr-2 text-rose-500" /> 抖店罗盘流量
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div onClick={() => setActiveCompassMetric('全店搜索结果曝光人数')} className={`cursor-pointer transition-all ${activeCompassMetric === '全店搜索结果曝光人数' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="全店搜索结果曝光人数" value={2450000} mom="↑ 5.2%" yoy="↑ 8.4%" /></div>
              <div onClick={() => setActiveCompassMetric('全店商品曝光人数')} className={`cursor-pointer transition-all ${activeCompassMetric === '全店商品曝光人数' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="全店商品曝光人数" value={5120000} mom="↑ 6.1%" yoy="↑ 10.2%" /></div>
              <div onClick={() => setActiveCompassMetric('全店搜索结果点击人数')} className={`cursor-pointer transition-all ${activeCompassMetric === '全店搜索结果点击人数' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="全店搜索结果点击人数" value={380000} mom="↑ 4.8%" yoy="↑ 7.5%" /></div>
              <div onClick={() => setActiveCompassMetric('全店商品点击人数')} className={`cursor-pointer transition-all ${activeCompassMetric === '全店商品点击人数' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="全店商品点击人数" value={820000} mom="↑ 5.4%" yoy="↑ 9.1%" /></div>
              <div onClick={() => setActiveCompassMetric('全店搜索成交人数')} className={`cursor-pointer transition-all ${activeCompassMetric === '全店搜索成交人数' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="全店搜索成交人数" value={12500} mom="↑ 8.2%" yoy="↑ 12.4%" /></div>
              <div onClick={() => setActiveCompassMetric('全店搜索用户支付金额')} className={`cursor-pointer transition-all ${activeCompassMetric === '全店搜索用户支付金额' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="全店搜索用户支付金额" value={1425800} mom="↑ 10.1%" yoy="↑ 15.2%" /></div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[320px]">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[12px] font-bold text-slate-600">{activeCompassMetric} 走势分析</span>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 overflow-hidden max-w-[60%]">
                  {['全店搜索结果曝光人数', '全店商品曝光人数', '全店搜索结果点击人数', '全店商品点击人数', '全店搜索成交人数', '全店搜索用户支付金额'].map(m => (
                    <button key={m} onClick={() => setActiveCompassMetric(m)} className={`px-2 py-0.5 text-[9px] font-bold rounded-md transition-all whitespace-nowrap ${activeCompassMetric === m ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-400'}`}>{m.replace('全店', '')}</button>
                  ))}
                </div>
              </div>
              <TrendChart data={generateTrendData(activeCompassMetric)} keys={[activeCompassMetric]} />
            </div>

            {/* 大类目词局部筛选及趋势图 */}
            <div className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Filter size={14} className="text-slate-400" />
                  <Select 
                    label="大类目词" 
                    value={categoryWord} 
                    options={categoryWordOptions} 
                    onChange={setCategoryWord} 
                  />
                </div>
                <div className="text-[11px] text-slate-400 font-bold bg-white px-3 py-1 rounded-full border border-slate-100">
                  提示：点击下方卡片可切换类目趋势图
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { label: '搜索结果曝光人数', value: 350000 },
                  { label: '商品曝光人数', value: 780000 },
                  { label: '搜索结果点击人数', value: 42000 },
                  { label: '商品点击人数', value: 85000 },
                  { label: '搜索成交人数', value: 1200 },
                  { label: '搜索用户支付金额', value: 185400 }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setActiveCategoryWordMetric(item.label)}
                    className={`cursor-pointer transition-all ${activeCategoryWordMetric === item.label ? 'ring-2 ring-indigo-500 rounded-xl' : ''}`}
                  >
                    <MetricCard 
                      label={`${categoryWord}-${item.label}`} 
                      value={Math.floor(item.value * (0.8 + Math.random() * 0.4))} 
                      mom={`↑ ${(Math.random()*5+2).toFixed(1)}%`} 
                      yoy={`↑ ${(Math.random()*8+4).toFixed(1)}%`}
                    />
                  </div>
                ))}
              </div>

              {/* 大类目词趋势图展示 */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[320px]">
                <div className="flex justify-between items-center mb-4">
                  <h5 className="text-[12px] font-bold text-slate-700 flex items-center">
                    <LineChart className="w-4 h-4 mr-2 text-indigo-500" />
                    {categoryWord} - {activeCategoryWordMetric} 走势分析
                  </h5>
                  <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                    {['搜索结果曝光人数', '商品曝光人数', '搜索结果点击人数', '商品点击人数', '搜索成交人数', '搜索用户支付金额'].map(m => (
                      <button 
                        key={m} 
                        onClick={() => setActiveCategoryWordMetric(m)} 
                        className={`px-2 py-0.5 text-[9px] font-bold rounded-md transition-all whitespace-nowrap ${activeCategoryWordMetric === m ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400'}`}
                      >
                        {m.replace('搜索用户支付金额', '支付金额')}
                      </button>
                    ))}
                  </div>
                </div>
                <TrendChart data={generateTrendData(activeCategoryWordMetric)} keys={[activeCategoryWordMetric]} />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="小红书流量指标" icon={<BookOpen className="w-4 h-4 text-rose-500" />}>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div onClick={() => setActiveXhsMetric('聚光进店UV')} className={`cursor-pointer transition-all ${activeXhsMetric === '聚光进店UV' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="聚光进店UV" value={50000} mom="↑ 4.2%" yoy="↑ 10.5%" /></div>
            <div onClick={() => setActiveXhsMetric('小红星全店UV')} className={`cursor-pointer transition-all ${activeXhsMetric === '小红星全店UV' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="小红星全店UV" value={120000} mom="↑ 6.8%" yoy="↑ 15.2%" /></div>
            <div onClick={() => setActiveXhsMetric('全店成交UV')} className={`cursor-pointer transition-all ${activeXhsMetric === '全店成交UV' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="全店成交UV" value={8500} mom="↑ 5.1%" yoy="↑ 12.4%" /></div>
            <div onClick={() => setActiveXhsMetric('全店成交GMV')} className={`cursor-pointer transition-all ${activeXhsMetric === '全店成交GMV' ? 'ring-2 ring-rose-500 rounded-xl' : ''}`}><MetricCard label="全店成交GMV" value={4125800} mom="↑ 8.4%" yoy="↑ 20.1%" labelColorClass="text-rose-600 font-bold" /></div>
          </div>
          
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[320px]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[12px] font-bold text-slate-600">{activeXhsMetric} 转化趋势</span>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {['聚光进店UV', '小红星全店UV', '全店成交UV', '全店成交GMV'].map(m => (
                  <button key={m} onClick={() => setActiveXhsMetric(m)} className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all ${activeXhsMetric === m ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                ))}
              </div>
            </div>
            <TrendChart data={generateTrendData(activeXhsMetric)} keys={[activeXhsMetric]} />
          </div>
        </div>
      </Section>
    </div>
  );
};

export default MediaOverview;
