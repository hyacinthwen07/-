
import React, { useState, useMemo } from 'react';
import { MetricCard, FilterBar, Select, Table, Section, SegmentedControl, formatNumber, SearchableMultiSelect } from '../components/SharedUI';
import { TrendChart, COLORS } from '../components/Charts';
import { BRANDS, PRODUCT_LINES } from '../constants';
import { 
  Video, 
  Search, 
  Users, 
  Activity, 
  Target, 
  ShieldCheck, 
  LineChart, 
  Calendar as CalendarIcon,
  Cloud,
  Compass,
  Filter,
  TrendingUp,
  MousePointer2,
  Users2,
  BarChart3,
  Rocket
} from 'lucide-react';

const DouyinMediaAnalysis: React.FC = () => {
  const [granularity, setGranularity] = useState('月');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-02-28');
  const [brand, setBrand] = useState('红之');
  const [activeKpiMetric, setActiveKpiMetric] = useState('总消耗金额');

  // 流量指标相关状态
  const [activeCloudSearchMetric, setActiveCloudSearchMetric] = useState('品牌搜索次数');
  const [activeCloudKeywordMetric, setActiveCloudKeywordMetric] = useState('品牌词搜索人数');
  const [activeCompassMetric, setActiveCompassMetric] = useState('全店搜索结果曝光人数');
  const [activeCategoryWordMetric, setActiveCategoryWordMetric] = useState('搜索结果曝光人数');
  const [categoryWord, setCategoryWord] = useState('卸妆油');

  // 达人流量分析状态
  const [activeTalentTrafficMetric, setActiveTalentTrafficMetric] = useState('看后搜索次数');
  const [selectedTrafficInfluencers, setSelectedTrafficInfluencers] = useState<string[]>(['全部']);

  // 达人投放与效能分析状态
  const [selectedEffortInfluencers, setSelectedEffortInfluencers] = useState<string[]>(['全部']);
  const [selectedEffortProducts, setSelectedEffortProducts] = useState<string[]>(['全部']);

  // 人群情况模块状态
  const [activeAudienceTab, setActiveAudienceTab] = useState<'品牌5A资产人群总趋势' | '品牌5A资产人群各级别趋势'>('品牌5A资产人群总趋势');

  const influencerOptions = ['全部', '酒窝向向', '美妆博主A', '种草达人B', '精致女孩C', '好物搜集官', '生活家小林', '陈思', '小扬', '广东夫妇', '骆王宇', '程十安', '潘雨润', '胜仔', '痞幼', '陈赫'];
  const productOptions = ['全部', '不纠结二代', '植萃卸妆油', '小蛮腰洁面', '白嘟嘟卸妆膏', '刺山柑面膜'];

  /**
   * 通用趋势数据生成逻辑
   */
  const generateTrendData = (metric: string | string[]) => {
    const data = [];
    const count = granularity === '日' ? 14 : granularity === '周' ? 8 : 12;
    const metrics = Array.isArray(metric) ? metric : [metric];
    
    for (let i = 1; i <= count; i++) {
      let label = '';
      if (granularity === '日') label = `02-${i.toString().padStart(2, '0')}`;
      else if (granularity === '周') label = `第${i}周`;
      else label = `2026-${i.toString().padStart(2, '0')}`;

      const row: any = { name: label };
      metrics.forEach(m => {
        const isRate = m.includes('率') || m.includes('ROI') || m.includes('占比') || m.includes('进度');
        const baseVal = isRate ? (Math.random() * 5 + 5) : (Math.random() * 1000000 + 500000);
        row[m] = parseFloat(baseVal.toFixed(2));
      });
      data.push(row);
    }
    return data;
  };

  const kpiMetrics = [
    { label: '总消耗金额', value: 2854000, yoy: '↑ 12.5%', tooltip: '总消耗 = 星图消耗 + 信息流消耗' },
    { label: '星图消耗', value: 1850000, mom: '↑ 8.2%' },
    { label: '信息流消耗', value: 1004000, mom: '↑ 20.1%' }
  ];

  const categoryWordOptions = ['卸妆油', '洗面奶', '痘肌洁面', '卸妆膏', '品牌', '红之免洗洗发水', '红之洗发水', '红之泥膜', '红之身体清洁'];

  // 达人发布情况表头
  const scheduleHeaders = [
    '素材归类', '对接人', '结算方式', '主题', '主页', '达人昵称', '人群美>悦>好>刚', '授权时长', '达人类型', '合作金额', '达人量级', '粉丝数量 (W)', '合作形式', '是否挂车', '计划发布日期', '实际发布时间', '产品', '附带产品', '发布链接', 'tag'
  ];
  
  // 达人发布情况数据模拟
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
    for (let i = 0; i < 40; i++) {
      const date = new Date(2026, 0, 1 + (i % 60)); 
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
        '', 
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
        '', 
        '', 
        ''  
      ]);
    }
    return rows.sort((a, b) => new Date(b[14]).getTime() - new Date(a[14]).getTime());
  }, []);

  const talentHeaders = ['时间', '达人昵称', '产品', '发布日期', '总曝光', '总互动', 'CPM', 'CPE', '云图搜索人数', '搜索成交额', '搜索转化率'];
  
  // 达人效能明细数据：按时间粒度汇总
  const talentRows = useMemo(() => {
    const influencers = ['美妆博主A', '种草达人B', '精致女孩C', '好物搜集官', '生活家小林', '酒窝向向', '陈思', '小扬'];
    const products = ['不纠结二代', '植萃卸妆油', '小蛮腰洁面', '白嘟嘟卸妆膏', '刺山柑面膜'];
    const rows = [];

    // 根据粒度生成时间标签
    const timeLabels = [];
    if (granularity === '月') {
      timeLabels.push('2026-01', '2026-02');
    } else if (granularity === '周') {
      for (let i = 1; i <= 8; i++) timeLabels.push(`2026 第${i}周`);
    } else {
      for (let i = 1; i <= 15; i++) timeLabels.push(`02-${i.toString().padStart(2, '0')}`);
    }

    timeLabels.forEach(label => {
      influencers.forEach((influencer, idx) => {
        // 简单模拟局部达人筛选
        if (!selectedEffortInfluencers.includes('全部') && !selectedEffortInfluencers.includes(influencer)) return;
        
        const product = products[idx % products.length];
        // 简单模拟局部产品筛选
        if (!selectedEffortProducts.includes('全部') && !selectedEffortProducts.includes(product)) return;

        const day = Math.floor(Math.random() * 28 + 1).toString().padStart(2, '0');
        const date = `2026-02-${day}`;
        const exposure = Math.floor(Math.random() * 800000 + 100000);
        const interaction = Math.floor(exposure * (Math.random() * 0.08 + 0.02));
        const searchCount = Math.floor(exposure * (Math.random() * 0.005 + 0.001));
        const gmv = Math.floor(searchCount * (Math.random() * 50 + 20));
        const cpm = (Math.random() * 10 + 10).toFixed(2);
        const cpe = (Math.random() * 0.5 + 0.4).toFixed(2);
        const convRate = (Math.random() * 3 + 2).toFixed(2) + '%';

        rows.push([
          <span className="text-blue-600 font-bold">{label}</span>,
          influencer,
          product,
          date,
          formatNumber(exposure),
          formatNumber(interaction),
          cpm,
          cpe,
          formatNumber(searchCount),
          formatNumber(gmv),
          convRate
        ]);
      });
    });

    return rows;
  }, [granularity, selectedEffortInfluencers, selectedEffortProducts]);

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

      <Section title="抖音消耗指标" icon={<Activity className="w-4 h-4 text-rose-500" />}>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {kpiMetrics.map((m, i) => (
              <div 
                key={i} 
                onClick={() => setActiveKpiMetric(m.label)}
                className={`cursor-pointer transition-all ${activeKpiMetric === m.label ? 'ring-2 ring-blue-500 ring-offset-2 rounded-xl' : ''}`}
              >
                <MetricCard {...m} labelColorClass={activeKpiMetric === m.label ? 'text-blue-600 font-bold' : ''} />
              </div>
            ))}
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                <LineChart className="w-4 h-4 mr-2 text-blue-500" />
                {activeKpiMetric} 趋势走势分析
              </h4>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {kpiMetrics.map(m => (
                  <button 
                    key={m.label} 
                    onClick={() => setActiveKpiMetric(m.label)}
                    className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all ${activeKpiMetric === m.label ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[300px]">
              <TrendChart data={generateTrendData(activeKpiMetric)} keys={[activeKpiMetric]} />
            </div>
          </div>
        </div>
      </Section>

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

            {/* 达人流量模块 */}
            <div className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 space-y-6 mt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Users className="w-4 h-4 text-purple-600" />
                  <h4 className="text-[14px] font-bold text-slate-700">达人流量分析</h4>
                  <SearchableMultiSelect 
                    label="达人" 
                    options={influencerOptions} 
                    selectedValues={selectedTrafficInfluencers} 
                    onChange={setSelectedTrafficInfluencers}
                    placeholder="搜索达人昵称..."
                  />
                </div>
                <div className="text-[11px] text-slate-400 font-bold bg-white px-3 py-1 rounded-full border border-slate-100">
                  提示：点击下方指标卡可切换趋势图
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: '看后搜索次数', value: 850000 },
                  { label: '看后搜索人数', value: 680000 },
                  { label: '看后搜成交人数', value: 12500 },
                  { label: '看后搜成交金额', value: 1542000 }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => setActiveTalentTrafficMetric(item.label)}
                    className={`cursor-pointer transition-all ${activeTalentTrafficMetric === item.label ? 'ring-2 ring-purple-500 rounded-xl' : ''}`}
                  >
                    <MetricCard 
                      label={item.label} 
                      value={item.value} 
                      mom={`↑ ${(Math.random()*6+2).toFixed(1)}%`} 
                      yoy={`↑ ${(Math.random()*10+5).toFixed(1)}%`}
                    />
                  </div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[320px]">
                <div className="flex justify-between items-center mb-4">
                  <h5 className="text-[12px] font-bold text-slate-700 flex items-center">
                    <LineChart className="w-4 h-4 mr-2 text-purple-500" />
                    {activeTalentTrafficMetric} 走势分析
                  </h5>
                  <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                    {['看后搜索次数', '看后搜索人数', '看后搜成交人数', '看后搜成交金额'].map(m => (
                      <button 
                        key={m} 
                        onClick={() => setActiveTalentTrafficMetric(m)} 
                        className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all ${activeTalentTrafficMetric === m ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-400'}`}
                      >
                        {m.replace('看后', '')}
                      </button>
                    ))}
                  </div>
                </div>
                <TrendChart data={generateTrendData(activeTalentTrafficMetric)} keys={[activeTalentTrafficMetric]} />
              </div>
            </div>

            {/* 人群情况模块 */}
            <div className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 space-y-6 mt-6">
              <div className="flex items-center space-x-2">
                <Users2 className="w-4 h-4 text-blue-600" />
                <h4 className="text-[14px] font-bold text-slate-700">人群情况分析</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { label: '品牌5A总资产人群', value: 12450000 },
                  { label: 'A1总资产人群', value: 6540000 },
                  { label: 'A2总资产人群', value: 3820000 },
                  { label: 'A3总资产人群', value: 1850000 },
                  { label: 'A4总资产人群', value: 240000 }
                ].map((item, idx) => (
                  <MetricCard 
                    key={idx}
                    label={item.label} 
                    value={item.value} 
                    mom={`↑ ${(Math.random()*4+1).toFixed(1)}%`} 
                    yoy={`↑ ${(Math.random()*8+3).toFixed(1)}%`}
                    labelColorClass={idx === 0 ? 'text-blue-600 font-black' : ''}
                  />
                ))}
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
                    {['品牌5A资产人群总趋势', '品牌5A资产人群各级别趋势'].map(tab => (
                      <button 
                        key={tab} 
                        onClick={() => setActiveAudienceTab(tab as any)}
                        className={`px-6 py-2 text-[12px] font-bold rounded-lg transition-all ${activeAudienceTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-[350px]">
                  {activeAudienceTab === '品牌5A资产人群总趋势' ? (
                    <TrendChart 
                      data={generateTrendData(['品牌5A总资产人群'])} 
                      keys={['品牌5A总资产人群']} 
                    />
                  ) : (
                    <TrendChart 
                      data={generateTrendData(['A1', 'A2', 'A3', 'A4'])} 
                      keys={['A1', 'A2', 'A3', 'A4']} 
                    />
                  )}
                </div>
              </div>
            </div>

            {/* 达人发布情况 */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col w-full mt-6">
              <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center">
                  <CalendarIcon className="w-4 h-4 mr-2 text-indigo-500" />
                  <span className="text-[13px] font-bold text-slate-700">达人发布情况</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-[10px] text-slate-400 font-bold bg-slate-100 px-2 py-1 rounded">更新状态：同步总览排期数据</div>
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
          </div>
        </div>
      </Section>

      <Section title="达人投放与效能分析" icon={<Rocket className="w-4 h-4 text-blue-600" />}>
        <div className="space-y-6">
          <div className="flex items-center space-x-4 mb-4">
            <SearchableMultiSelect 
              label="达人" 
              options={influencerOptions} 
              selectedValues={selectedEffortInfluencers} 
              onChange={setSelectedEffortInfluencers}
              placeholder="搜索达人昵称..."
            />
            <SearchableMultiSelect 
              label="产品" 
              options={productOptions} 
              selectedValues={selectedEffortProducts} 
              onChange={setSelectedEffortProducts}
              placeholder="搜索产品名称..."
            />
          </div>

          <Table headers={talentHeaders} rows={talentRows} pageSize={6} stickyCount={1} />
        </div>
      </Section>
    </div>
  );
};

export default DouyinMediaAnalysis;
