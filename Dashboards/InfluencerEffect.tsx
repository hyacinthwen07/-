
import React, { useState, useMemo } from 'react';
import { MetricCard, Select, Table, Section, SegmentedControl, formatNumber } from '../components/SharedUI';
import { DistributionChart, SimpleBarChart, COLORS, StackedBarChart, TrendChart } from '../components/Charts';
import { BRANDS } from '../constants';
import { 
  AlertTriangle, 
  Calendar, 
  Users, 
  TrendingUp, 
  ShieldCheck, 
  Award, 
  Filter, 
  Building2, 
  ShoppingBag, 
  Info, 
  UserCheck, 
  BarChart3, 
  LineChart, 
  PieChart, 
  List, 
  Share2,
  Layers,
  Puzzle,
  FileBarChart2
} from 'lucide-react';

const InfluencerEffect: React.FC = () => {
  const [granularity, setGranularity] = useState('月');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-01-12');
  
  // 全局多维筛选器
  const [filters, setFilters] = useState({
    brand: '红之',
    store: '全部店铺',
    agency: '全部机构',
    influencer: '全部达人',
    category: '全部类目',
    subCategory: '全部品类',
    product: '全部产品'
  });

  // 板块局部指标切换状态
  const [activeLevelMetric, setActiveLevelMetric] = useState('GMV');
  const [activeAgencyMetric, setActiveAgencyMetric] = useState('GMV');
  const [activeModeMetric, setActiveModeMetric] = useState('GMV');
  const [activeProjectMetric, setActiveProjectMetric] = useState('GMV');

  const coreMetrics = [
    { label: '达播总成交额(GMV)', value: 5218500, mom: '↑ 14.2%', tooltip: '通过达人直播产生的总成交额' },
    { label: '达播净成交额(GSV)', value: 4125800, mom: '↑ 12.8%', tooltip: '扣除退款后的真实成交额' },
    { label: '费比', value: '35.1%', mom: '↑ 6.2%', labelColorClass: 'text-blue-600 font-bold', tooltip: '计算公式：(预估佣金 + 坑位费 + 短直费用) / 达播总净成交额(GSV)' },
    { label: '预估佣金总额', value: 845000, mom: '↑ 8.4%', labelColorClass: 'text-rose-600' },
    { label: '坑位费投入', value: 750000, mom: '↑ 12.5%', labelColorClass: 'text-slate-600' },
    { label: '短直费用投入', value: 350000, mom: '↑ 15.4%', labelColorClass: 'text-indigo-600', tooltip: '短视频带货及直播间直接挂载视频的相关费用投入' },
    { label: '直播场次', value: 458, mom: '↑ 22' },
    { label: '退款率', value: '18.4%', mom: '↘ 1.2%', labelColorClass: 'text-rose-600' },
    { label: '新客成交率', value: '65.2%', mom: '↑ 2.5%', labelColorClass: 'text-blue-600' },
    { label: '老客成交率', value: '34.8%', mom: '↘ 2.5%', labelColorClass: 'text-orange-600' },
    { label: '目标达成率(GSV)', value: '108.5%', completion: 108.5 },
  ];

  // 生成时间粒度标签列表
  const dateLabels = useMemo(() => {
    const labels = [];
    const points = granularity === '日' ? 12 : granularity === '周' ? 4 : 6;
    for (let i = 1; i <= points; i++) {
      if (granularity === '日') labels.push(`2026-01-${i.toString().padStart(2, '0')}`);
      else if (granularity === '周') labels.push(`2026 第${i}周`);
      else labels.push(`2026-0${i}`);
    }
    return labels;
  }, [granularity]);

  // 1. 达播资源公海池
  const poolHeaders = ['达人', '达人量级', '机构名称', '跟进人', '达人上播次数', 'GMV', 'GSV', '销售目标', '完成率', '坑位费', '佣金比例', '预估佣金', '费比', '合作周期内完成率', '沟通进度'];
  const poolRows = [
    [<div className="font-bold">张雨绮</div>, 'S级', '星辉文化', '张三', '12', '1,850,000', '1,524,000', '1,350,000', <span className="text-emerald-600 font-bold">112%</span>, '500,000', '20%', '304,800', '52.81%', '108%', <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-[10px]">推进中</span>],
    [<div className="font-bold">衣哥</div>, 'A级', '无忧传媒', '李四', '8', '854,000', '712,000', '680,000', <span className="text-emerald-600 font-bold">104.8%</span>, '150,000', '15%', '106,800', '36.07%', '101%', <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[10px]">已签合同</span>],
    [<div className="font-bold">我是张凯毅</div>, 'A级', '愿景娱乐', '王五', '5', '321,000', '285,000', '440,000', <span className="text-rose-500 font-bold">64.2%</span>, '80,000', '15%', '42,750', '43.07%', '58%', <span className="px-2 py-0.5 bg-amber-50 text-amber-600 rounded text-[10px]">寄样中</span>],
    [<div className="font-bold">搭搭</div>, 'B级', '美腕', '赵六', '3', '52,000', '45,000', '260,000', <span className="text-rose-600 font-bold">17.3%</span>, '30,000', '20%', '9,000', '86.67%', '12%', <span className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded text-[10px]">待排期</span>]
  ];

  // 2. 监控与排期
  const monitorHeaders = ['达人', '跟进人', '合同到期日', '剩余天数', '目标GSV', '今日实时达成(GSV)', '累计达成率', '状态预警'];
  const monitorRows = [
    ['我是张凯毅', '王五', '2026-02-10', '28', '400,000', '10,200', '64.2%', <div className="flex flex-col gap-1"><span className="px-2 py-0.5 bg-rose-100 text-rose-700 rounded text-[10px] font-bold w-fit flex items-center"><AlertTriangle size={10} className="mr-1" /> T-30警告</span></div>],
    ['搭搭', '赵六', '2026-02-05', '23', '250,000', '980', '17.3%', <div className="flex flex-col gap-1"><span className="px-2 py-0.5 bg-rose-600 text-white rounded text-[10px] font-bold w-fit flex items-center"><AlertTriangle size={10} className="mr-1 animate-pulse" /> 极高风险</span></div>]
  ];

  // 修改：在表头添加 GSV
  const scheduleHeaders = [
    '上播日期', 
    '上播时间', 
    '产品', 
    '负责媒介', 
    '平台', 
    '机构', 
    '达人', 
    '费比', 
    '产品机制', 
    '预估GMV', 
    '实际GMV (剔除红包)', 
    'GSV',
    <span className="text-rose-600 font-bold">特殊备注 (玩法&链接)</span>, 
    '实际达成率'
  ];
  
  const scheduleRows = [
    [
      '2026-01-15', 
      '19:00 - 23:00', 
      '小蛮腰洁面150g', 
      '媒介A组', 
      '抖音', 
      '星辉文化', 
      '张雨绮', 
      '32.5%', 
      '买1赠1', 
      '1,500,000', 
      '1,650,000', 
      '1,353,000', // GSV 数据位
      '年度S级合作专场', 
      <span className="text-emerald-600 font-bold">110.0%</span>
    ],
    [
      '2026-01-16', 
      '20:00 - 22:30', 
      '植萃卸妆油', 
      '媒介B组', 
      '抖音', 
      '无忧传媒', 
      '衣哥', 
      '28.4%', 
      '第二件半价', 
      '800,000', 
      '785,000', 
      '643,700', // GSV 数据位
      '混合坑位，重点引流', 
      <span className="text-slate-600 font-bold">98.1%</span>
    ]
  ];

  // 3. 达人直播产出明细
  const outputHeaders = ['日期', '达人名称', '达人量级', '机构名称', '直播产品', '直播机制', 'GMV', 'GSV', '费比', '退款率', '完成率', '新客占比', '老客占比'];
  const outputRows = useMemo(() => {
    const rows: any[][] = [];
    dateLabels.forEach(date => {
      [
        { name: '张雨绮', level: 'S级', agency: '星辉文化', gmv: 250000, ratio: '25.4%', rate: '98%', product: '小蛮腰洁面', mechanism: '买1赠1' },
        { name: '衣哥', level: 'A级', agency: '无忧传媒', gmv: 120000, ratio: '18.2%', rate: '105%', product: '植萃卸妆油', mechanism: '两件8折' },
        { name: '我是张凯毅', level: 'A级', agency: '愿景娱乐', gmv: 85000, ratio: '22.1%', rate: '85%', product: '刺山柑面膜', mechanism: '买1赠2' },
        { name: '搭搭', level: 'B级', agency: '美腕', gmv: 42000, ratio: '26.5%', rate: '72%', product: '小亲净洁面', mechanism: '第2件0元' }
      ].forEach(d => {
        const gsvValue = d.gmv * 0.82;
        const refundRate = (Math.random() * 5 + 15).toFixed(1) + '%';
        const newCust = (Math.random() * 10 + 60).toFixed(1) + '%';
        const oldCust = (100 - parseFloat(newCust)).toFixed(1) + '%';
        
        rows.push([
          date, 
          d.name, 
          d.level, 
          d.agency, 
          d.product,
          d.mechanism,
          formatNumber(d.gmv), 
          formatNumber(gsvValue), 
          d.ratio, 
          <span className="text-rose-500 font-medium">{refundRate}</span>,
          d.rate,
          newCust,
          oldCust
        ]);
      });
    });
    return rows;
  }, [dateLabels]);

  // 4. 量级贡献情况
  const getLevelChartData = (metric: string) => {
    const factor = metric === 'GSV' ? 0.82 : 1.0;
    return [
      { name: 'S级', value: 2854000 * factor, ratio: '54.7%' },
      { name: 'A级', value: 1542000 * factor, ratio: '29.5%' },
      { name: 'B级', value: 521000 * factor, ratio: '10.0%' },
      { name: 'C级', value: 301500 * factor, ratio: '5.8%' },
    ];
  };

  const levelPieData = useMemo(() => getLevelChartData(activeLevelMetric), [activeLevelMetric]);

  const levelTrendData = useMemo(() => {
    const factor = activeLevelMetric === 'GSV' ? 0.82 : 1.0;
    return dateLabels.map(label => ({
      name: label,
      'S级': Math.floor((Math.random() * 500000 + 400000) * factor),
      'A级': Math.floor((Math.random() * 300000 + 200000) * factor),
      'B级': Math.floor((Math.random() * 100000 + 50000) * factor),
      'C级': Math.floor((Math.random() * 50000 + 20000) * factor),
    }));
  }, [dateLabels, activeLevelMetric]);

  const levelRatioTrendData = useMemo(() => {
    return dateLabels.map(label => ({
      name: label,
      'S级费比': parseFloat((Math.random() * 5 + 32).toFixed(2)),
      'A级费比': parseFloat((Math.random() * 5 + 28).toFixed(2)),
      'B级费比': parseFloat((Math.random() * 5 + 25).toFixed(2)),
      'C级费比': parseFloat((Math.random() * 5 + 22).toFixed(2)),
    }));
  }, [dateLabels]);

  // 5. 品类产出情况
  const perspectiveHeaders = ['日期', '类目', '品类', '产品', '达人量级', 'GMV', 'GSV', '费比'];
  const perspectiveRows = useMemo(() => {
    const rows: any[][] = [];
    ['S级', 'A级', 'B级', 'C级'].forEach(level => {
      ['洁面', '卸妆'].forEach(cat => {
        dateLabels.slice(0, 2).forEach(date => {
          const gmv = Math.random() * 100000 + 50000;
          const gsv = gmv * 0.81;
          rows.push([date, cat, `${cat}子品类`, `热销产品-${level}`, level, formatNumber(gmv), formatNumber(gsv), (Math.random() * 10 + 25).toFixed(2) + '%']);
        });
      });
    });
    return rows;
  }, [dateLabels]);

  // 6. 合作机构产出情况
  const agencyPieData = useMemo(() => {
    const factor = activeAgencyMetric === 'GSV' ? 0.82 : 1.0;
    return [
      { name: '星辉文化', value: 1850000 * factor, ratio: '35.4%' },
      { name: '无忧传媒', value: 1240000 * factor, ratio: '23.8%' },
      { name: '愿景娱乐', value: 854000 * factor, ratio: '16.4%' },
      { name: '美腕', value: 652000 * factor, ratio: '12.5%' },
      { name: '其他机构', value: 622500 * factor, ratio: '11.9%' }
    ];
  }, [activeAgencyMetric]);

  const agencyTrendData = useMemo(() => {
    const factor = activeAgencyMetric === 'GSV' ? 0.82 : 1.0;
    return dateLabels.map(label => ({
      name: label,
      '星辉文化': Math.floor((Math.random() * 400000 + 300000) * factor),
      '无忧传媒': Math.floor((Math.random() * 300000 + 200000) * factor),
      '愿景娱乐': Math.floor((Math.random() * 150000 + 100000) * factor),
      '美腕': Math.floor((Math.random() * 100000 + 50000) * factor),
    }));
  }, [dateLabels, activeAgencyMetric]);

  const agencyRatioTrendData = useMemo(() => {
    return dateLabels.map(label => ({
      name: label,
      '星辉费比': parseFloat((Math.random() * 5 + 32).toFixed(2)),
      '无忧费比': parseFloat((Math.random() * 5 + 28).toFixed(2)),
      '愿景费比': parseFloat((Math.random() * 5 + 25).toFixed(2)),
      '美腕费比': parseFloat((Math.random() * 5 + 22).toFixed(2)),
    }));
  }, [dateLabels]);

  // 7. 合作方式产出情况 (已删除“挂车”)
  const modePieData = useMemo(() => {
    const factor = activeModeMetric === 'GSV' ? 0.82 : 1.0;
    return [
      { name: '直播', value: 3254000 * factor, ratio: '68.4%' },
      { name: '达人橱窗', value: 852000 * factor, ratio: '18.3%' },
      { name: '挂链', value: 654000 * factor, ratio: '13.3%' },
    ];
  }, [activeModeMetric]);

  const modeTrendData = useMemo(() => {
    const factor = activeModeMetric === 'GSV' ? 0.82 : 1.0;
    return dateLabels.map(label => ({
      name: label,
      '直播': Math.floor((Math.random() * 600000 + 500000) * factor),
      '达人橱窗': Math.floor((Math.random() * 200000 + 100000) * factor),
      '挂链': Math.floor((Math.random() * 100000 + 20000) * factor),
    }));
  }, [dateLabels, activeModeMetric]);

  const modeDetailHeaders = ['日期', '合作方式', '达人名称', 'GMV', 'GSV', '费比'];
  const modeDetailRows = useMemo(() => {
    const rows: any[][] = [];
    ['直播', '挂链', '达人橱窗'].forEach(mode => {
      ['张雨绮', '衣哥', '我是张凯毅'].forEach(influencer => {
        dateLabels.slice(0, 2).forEach(date => {
          const gmv = Math.random() * 200000 + 50000;
          const gsv = gmv * 0.83;
          rows.push([
            date,
            <span className="font-bold text-slate-700">{mode}</span>,
            influencer,
            formatNumber(gmv),
            formatNumber(gsv),
            (Math.random() * 8 + 25).toFixed(2) + '%'
          ]);
        });
      });
    });
    return rows;
  }, [dateLabels]);

  // 8. 短直项目产出 - 根据需求修改
  const influencerTypePieData = useMemo(() => {
    const factor = activeProjectMetric === 'GSV' ? 0.82 : 1.0;
    return [
      { name: '电商型达人', value: 3452000 * factor, ratio: '66.2%' },
      { name: '种草型达人', value: 1766500 * factor, ratio: '33.8%' }
    ];
  }, [activeProjectMetric]);

  // 短直项目趋势数据维持原维度
  const projectModeTrendData = useMemo(() => {
    const factor = activeProjectMetric === 'GSV' ? 0.82 : 1.0;
    return dateLabels.map(label => ({
      name: label,
      '单坑': Math.floor((Math.random() * 200000 + 100000) * factor),
      '专场': Math.floor((Math.random() * 400000 + 200000) * factor),
      '年款': Math.floor((Math.random() * 100000 + 50000) * factor),
      '短直': Math.floor((Math.random() * 100000 + 40000) * factor),
      '挂链': Math.floor((Math.random() * 5000 + 20000) * factor),
    }));
  }, [dateLabels, activeProjectMetric]);

  const projectDetailRows = useMemo(() => {
    const rows: any[][] = [];
    ['单坑', '专场', '年款', '短直', '挂链'].forEach(type => {
      ['张雨绮', '衣哥'].forEach(influencer => {
        dateLabels.slice(0, 2).forEach(date => {
          const gmv = Math.random() * 300000 + 100000;
          const gsv = gmv * 0.82;
          const commerceLine = formatNumber(Math.random() * 50000);
          const svExpense = formatNumber(Math.random() * 20000);
          const livePit = formatNumber(Math.random() * 80000);
          const refundRate = (Math.random() * 5 + 15).toFixed(2) + '%';
          const newCustRatio = (Math.random() * 10 + 60).toFixed(2) + '%';
          const oldCustRatio = (100 - parseFloat(newCustRatio)).toFixed(2) + '%';
          
          rows.push([
            date,
            <span className="font-bold text-indigo-700">{type}</span>,
            influencer,
            commerceLine,
            svExpense,
            livePit,
            formatNumber(gmv),
            formatNumber(gsv),
            (Math.random() * 10 + 28).toFixed(2) + '%',
            <span className="text-rose-500">{refundRate}</span>,
            newCustRatio,
            oldCustRatio
          ]);
        });
      });
    });
    return rows;
  }, [dateLabels]);

  const projectDetailHeaders = [
    '日期', 
    '项目类型', 
    '达人名称', 
    '商条', 
    '短视频费用', 
    '直播坑位/佣金', 
    'GMV', 
    'GSV', 
    '总费比', 
    '退款率', 
    '新客占比', 
    '老客占比'
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* 筛选器 */}
      <div className="sticky top-0 z-40 bg-[#f8fafc] pt-4 pb-2 -mx-6 px-6 mb-4">
        <div className="bg-white px-8 py-6 rounded-xl border border-slate-200 shadow-sm flex items-start gap-8">
          <div className="flex flex-col items-center pt-2 space-y-1">
            <Filter className="w-4 h-4 text-blue-500" />
            <span className="text-[12px] font-bold text-slate-700 whitespace-nowrap">全维筛选</span>
          </div>
          <div className="flex-1 space-y-5">
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
              <SegmentedControl label="时间粒度" options={['日', '周', '月', '季', '半年', '年']} value={granularity} onChange={setGranularity} />
              <div className="flex items-center space-x-2">
                <label className="text-[12px] font-bold text-slate-500">时间范围</label>
                <div className="flex items-center bg-white border border-slate-200 rounded-lg px-2 h-8">
                  <input type="text" value={startDate} readOnly className="text-[12px] font-bold text-slate-800 w-24 outline-none bg-transparent" />
                  <span className="mx-2 text-slate-300">-</span>
                  <input type="text" value={endDate} readOnly className="text-[12px] font-bold text-slate-800 w-24 outline-none bg-transparent" />
                </div>
              </div>
              <Select label="品牌" value={filters.brand} options={['红之', 'TUCO']} onChange={v => setFilters({...filters, brand: v})} />
              <Select label="店铺名称" value={filters.store} options={['全部店铺', '红之官方旗舰店', 'TUCO官方店']} onChange={v => setFilters({...filters, store: v})} />
            </div>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
              {/* 修改：在出单机构中添加“非机构达人” */}
              <Select label="出单机构" value={filters.agency} options={['全部机构', '星辉文化', '无忧', '愿景', '美腕', '非机构达人']} onChange={v => setFilters({...filters, agency: v})} />
              <Select label="达人名称" value={filters.influencer} options={['全部达人', '张雨绮', '衣哥', '搭搭', '凯毅']} onChange={v => setFilters({...filters, influencer: v})} />
              <Select label="类目" value={filters.category} options={['全部类目', '洁面', '卸妆', '面霜']} onChange={v => setFilters({...filters, category: v})} />
              <Select label="品类" value={filters.subCategory} options={['全部品类', '洁面乳', '卸妆油']} onChange={v => setFilters({...filters, subCategory: v})} />
              <Select label="产品" value={filters.product} options={['全部产品', '小蛮腰洁面', '植萃卸妆油']} onChange={v => setFilters({...filters, product: v})} />
            </div>
          </div>
        </div>
      </div>

      <Section title="达播整体核心经营指标" icon={<TrendingUp className="w-4 h-4 text-emerald-500" />}>
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {coreMetrics.map((m, i) => <MetricCard key={i} {...m} />)}
        </div>
      </Section>

      <Section title="达播资源公海池 (业务交叉表)" icon={<Building2 className="w-4 h-4 text-blue-500" />}>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <Table headers={poolHeaders} rows={poolRows} pageSize={10} stickyCount={3} columnWidths={[160, 80, 140, 80, 100, 100, 100, 100, 80, 100, 80, 100, 80, 130, 120]} />
        </div>
      </Section>

      <div className="flex flex-col gap-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
            <div className="flex items-center"><AlertTriangle className="w-4 h-4 mr-2 text-rose-500" /><span className="text-[13px] font-bold text-slate-700">达人履约监控预警</span></div>
          </div>
          <div className="p-4 flex-1"><Table headers={monitorHeaders} rows={monitorRows} pageSize={5} /></div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-5 py-3 border-b border-slate-100 bg-slate-50 flex items-center"><Calendar className="w-4 h-4 mr-2 text-blue-500" /><span className="text-[13px] font-bold text-slate-700">达人合作排期看板</span></div>
          <div className="p-4 flex-1">
            <Table 
              headers={scheduleHeaders} 
              rows={scheduleRows} 
              pageSize={5} 
              stickyCount={1}
              columnWidths={[100, 110, 140, 100, 80, 120, 100, 80, 120, 110, 140, 100, 180, 100]}
            />
          </div>
        </div>
      </div>

      <Section title="达人直播产出明细" icon={<List className="w-4 h-4 text-blue-500" />}>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <Table headers={outputHeaders} rows={outputRows} pageSize={10} columnWidths={[110, 120, 100, 130, 130, 120, 110, 110, 100, 100, 100, 100, 100]} />
        </div>
      </Section>

      <Section title="量级贡献情况" icon={<Award className="w-4 h-4 text-amber-500" />}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold text-slate-700 flex items-center">不同量级贡献占比与数值</h3>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {['GMV', 'GSV'].map(m => (
                  <button key={m} onClick={() => setActiveLevelMetric(m)} className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all ${activeLevelMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                ))}
              </div>
            </div>
            <DistributionChart data={levelPieData} />
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
            <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center"><BarChart3 className="w-4 h-4 mr-2 text-blue-500" />量级产出明细统计</h3>
            <Table 
              headers={['量级', 'GMV', 'GMV占比', 'GSV', '费比']} 
              rows={levelPieData.map((d, i) => [
                <div className="flex items-center"><div className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>{d.name}</div>, 
                formatNumber(d.value / (activeLevelMetric === 'GSV' ? 0.82 : 1.0)), 
                <span className="text-blue-600 font-bold">{d.ratio}</span>, 
                formatNumber(d.value / (activeLevelMetric === 'GSV' ? 1.0 : 0.82) * 0.82),
                <span className="text-slate-600 font-bold">{(42 - i*5).toFixed(2)}%</span>
              ])} 
            />
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
             <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center"><TrendingUp className="w-4 h-4 mr-2 text-blue-500" />量级时序分布 ({activeLevelMetric})</h3>
             <div className="h-[300px]"><StackedBarChart data={levelTrendData} keys={['S级', 'A级', 'B级', 'C级']} /></div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
             <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center"><LineChart className="w-4 h-4 mr-2 text-emerald-500" />量级费比波动趋势 ({granularity})</h3>
             <div className="h-[300px]"><TrendChart data={levelRatioTrendData} keys={['S级费比', 'A级费比', 'B级费比', 'C级费比']} /></div>
          </div>
        </div>
      </Section>

      <Section title="品类产出情况" icon={<ShoppingBag className="w-4 h-4 text-blue-500" />}>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
             <div className="flex items-center space-x-2">
               <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
               <span className="text-[13px] font-bold text-slate-700">品类-产品产出透视 (GMV/GSV/费比)</span>
             </div>
          </div>
          <Table headers={perspectiveHeaders} rows={perspectiveRows} pageSize={10} stickyCount={1} />
        </div>
      </Section>

      <Section title="合作机构产出情况" icon={<Users className="w-4 h-4 text-indigo-500" />}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold text-slate-700 flex items-center">不同机构贡献占比与数值</h3>
              <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                {['GMV', 'GSV'].map(m => (
                  <button key={m} onClick={() => setActiveAgencyMetric(m)} className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all ${activeAgencyMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                ))}
              </div>
            </div>
            <DistributionChart data={agencyPieData} />
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
            <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center"><BarChart3 className="w-4 h-4 mr-2 text-blue-500" />机构产出明细统计</h3>
            <Table 
              headers={['机构名称', 'GMV', 'GSV', '占比', '平均费比']} 
              rows={agencyPieData.map((d, i) => [
                <div className="flex items-center"><div className="w-2 h-2 rounded-full mr-2" style={{backgroundColor: COLORS[i % COLORS.length]}}></div>{d.name}</div>, 
                formatNumber(d.value / (activeAgencyMetric === 'GSV' ? 0.82 : 1.0)), 
                formatNumber(d.value / (activeAgencyMetric === 'GSV' ? 1.0 : 0.82) * 0.82),
                <span className="text-blue-600 font-bold">{d.ratio}</span>, 
                <span className="text-slate-600 font-bold">{(38 - i*4).toFixed(2)}%</span>
              ])} 
            />
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
             <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center"><TrendingUp className="w-4 h-4 mr-2 text-indigo-500" />机构时序分布 ({activeAgencyMetric})</h3>
             <div className="h-[300px]"><StackedBarChart data={agencyTrendData} keys={['星辉文化', '无忧传媒', '愿景娱乐', '美腕']} /></div>
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
             <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center"><LineChart className="w-4 h-4 mr-2 text-rose-500" />机构费比波动趋势 ({granularity})</h3>
             <div className="h-[300px]"><TrendChart data={agencyRatioTrendData} keys={['星辉费比', '无忧费比', '愿景费比', '美腕费比']} /></div>
          </div>
        </div>
      </Section>

      <Section title="合作方式产出情况" icon={<Layers className="w-4 h-4 text-emerald-500" />}>
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold text-slate-700 flex items-center">各合作方式贡献占比</h3>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {['GMV', 'GSV'].map(m => (
                    <button key={m} onClick={() => setActiveModeMetric(m)} className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all ${activeModeMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <DistributionChart data={modePieData} />
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
              <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2 text-emerald-500" />
                各合作方式时序走势 ({activeModeMetric})
              </h3>
              <div className="h-[300px]">
                <StackedBarChart data={modeTrendData} keys={['直播', '挂链', '达人橱窗']} />
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
               <span className="text-[13px] font-bold text-slate-700">合作方式-达人明细统计表</span>
            </div>
            <Table headers={modeDetailHeaders} rows={modeDetailRows} pageSize={10} />
          </div>
        </div>
      </Section>

      <Section title="短直项目产出" icon={<Puzzle className="w-4 h-4 text-indigo-600" />}>
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-sm font-bold text-slate-700 flex items-center">短直达人类型的GMV占比</h3>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {['GMV', 'GSV'].map(m => (
                    <button key={m} onClick={() => setActiveProjectMetric(m)} className={`px-4 py-1 text-[10px] font-bold rounded-md transition-all ${activeProjectMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <DistributionChart data={influencerTypePieData} />
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
              <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center">
                <TrendingUp className="w-4 h-4 mr-2 text-indigo-600" />
                短直项目时序分布 ({activeProjectMetric})
              </h3>
              <div className="h-[300px] flex items-center justify-center">
                {granularity === '日' ? (
                  <div className="flex flex-col items-center justify-center text-slate-400 space-y-2">
                    <FileBarChart2 size={48} className="opacity-20" />
                    <span className="text-sm font-medium">暂无数据</span>
                    <span className="text-[11px] opacity-70">日粒度下不支持时序分布展示，请切换至周/月/季</span>
                  </div>
                ) : (
                  <StackedBarChart data={projectModeTrendData} keys={['单坑', '专场', '年款', '短直', '挂链']} />
                )}
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
               <span className="text-[13px] font-bold text-slate-700">短直项目-达人明细产出统计表</span>
            </div>
            <Table 
              headers={projectDetailHeaders} 
              rows={projectDetailRows} 
              pageSize={10} 
              stickyCount={3}
              columnWidths={[100, 90, 90, 80, 100, 120, 100, 100, 80, 80, 80, 80]}
            />
          </div>
        </div>
      </Section>
    </div>
  );
};

export default InfluencerEffect;
