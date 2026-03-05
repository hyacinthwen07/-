import React, { useState, useMemo } from 'react';
import { FilterBar, Select, Table, Section, SegmentedControl, MetricCard, formatNumber, MultiSelect } from '../components/SharedUI';
import { BRANDS } from '../constants';
import { Info, Activity, Zap, TrendingUp, Users, BarChart3, LineChart, UserPlus, Clock, ArrowRightLeft, Table as TableIcon, Layers, Video, ShoppingBag, Target, PieChart, PlayCircle, BarChart4, History, Share2, MousePointer2, GitFork } from 'lucide-react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart as ReLineChart, AreaChart, Area, PieChart as RePieChart, Pie, Cell, BarChart } from 'recharts';

const SelfBroadcast: React.FC = () => {
  const [granularity, setGranularity] = useState('月');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-01-12');
  
  // 对比时间 range
  const [contrastStartDate, setContrastStartDate] = useState('2025-12-01');
  const [contrastEndDate, setContrastEndDate] = useState('2025-12-12');
  
  // 全局筛选器状态
  const [filter, setFilter] = useState({ 
    brand: '红之', 
    sessions: ['全部'],
    anchors: ['全部'],
    position: '全部岗位',
    accounts: ['全部']
  });

  // 筛选器选项
  const sessionOptions = ['全部', '早场', '午场', '晚场', '通宵场', '经理场', '达人进播场'];
  const anchorOptions = ['全部', '1号主播', '2号主播', '3号主播', '4号主播', '5号主播'];
  const positionOptions = ['全部岗位', '主播', '场控', '运营'];

  // 直播账号选项：随品牌联动
  const accountOptions = useMemo(() => {
    if (filter.brand === '红之') return ['全部', '红之官方旗舰店', '渠道1号', '渠道2号'];
    if (filter.brand === 'TUCO') return ['全部', 'TUCO官方旗舰店'];
    return ['全部'];
  }, [filter.brand]);

  const handleBrandChange = (newBrand: string) => {
    setFilter(prev => ({ ...prev, brand: newBrand, accounts: ['全部'] }));
  };

  // 局部指标切换状态
  const [salesMetric, setSalesMetric] = useState('GMV');
  const [trafficValMetric, setTrafficValMetric] = useState('曝光人数');
  const [trafficRateMetric, setTrafficRateMetric] = useState('进入率');
  const [retentionMetric, setRetentionMetric] = useState('最高在线人数');
  const [followerMetric, setFollowerMetric] = useState('新增粉丝数');
  
  // 三、账号时段数据局部指标切换 (升级为双轴控制)
  const [leftTimeMetric, setLeftTimeMetric] = useState('消耗');
  const [rightTimeMetric, setRightTimeMetric] = useState('GMV');
  const timeMetricOptions = ['GMV', 'GSV', '消耗', 'ROI', '退款率', '直播间曝光人数', '直播间点击人数', '进入率', '转化率', '看播成本'];

  // 新增：时段局部多选筛选器状态
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>(['全部']);

  // 新增：五、场次时段局部筛选状态
  const sessionTimeSlotOptions = useMemo(() => ['全部', '04:00:00 - 04:59:59', '05:00:00 - 05:59:59', '06:00:00 - 06:59:59', '07:00:00 - 07:59:59', '08:00:00 - 08:59:59'], []);
  const [selectedSessionTimeSlots, setSelectedSessionTimeSlots] = useState<string[]>(['全部']);

  // --- 四、直播渠道流量 局部状态 ---
  // 指标对比与时间粒度趋势共享指标
  const [channelBarMetric, setChannelBarMetric] = useState('直播间曝光次数');
  const [channelLineMetric, setChannelLineMetric] = useState('直播间曝光-观看率(次数)');
  
  // 渠道筛选器状态
  const trafficChannels = ['推荐feed', '直播广场', '同城', '直播推荐-其他推荐场', '短视频引流', '关注', '搜索', '个人主页&店铺&橱窗', '抖音商城推荐', '活动页', '头条西瓜', '其他'];
  const [trendChannelFilter, setTrendChannelFilter] = useState('推荐feed');
  const [sessionTrendChannelFilter, setSessionTrendChannelFilter] = useState('推荐feed');

  const channelBarOptions = ['直播间曝光次数', '直播间观看次数', '直播间互动次数', '新增粉丝数', '商品曝光次数', '商品点击次数', '成交订单数', '成交人数', '用户支付金额', '成交件数', '千次观看用户支付金额', '客单价', '千次观看营收', '千川消耗'];
  const channelLineOptions = ['直播间曝光-观看率(次数)', '直播间观看-互动率(次数)', '商品曝光-点击率(次数)', '商品点击-成交率(次数)', '流量占比', '观看占比', '成交占比'];

  // 渠道场次流量对比 局部指标 (更新为与趋势一致的选项集)
  const [sessionCompBarMetric, setSessionCompBarMetric] = useState('观看次数');
  const [sessionCompLineMetric, setSessionCompLineMetric] = useState('直播间观看-互动率(次数)');

  // 场次趋势指标
  const [sessionBarMetric, setSessionBarMetric] = useState('观看次数');
  const [sessionLineMetric, setSessionLineMetric] = useState('直播间观看-互动率(次数)');

  const sessionBarTrendOptions = ['观看次数', '观看人数', '用户支付金额', '成交订单数', '笔单价', '千川消耗'];
  const sessionLineTrendOptions = ['直播间观看-互动率(次数)', '直播间观看-成交率(次数)'];

  // 五、新增的主播表现力联动状态
  const [perfMetric, setPerfMetric] = useState('时均GMV');
  const [selectedPerfAnchors, setSelectedPerfAnchors] = useState(['全部', '1号主播', '2号主播', '3号主播']);
  const [selectedPerfSessions, setSelectedPerfSessions] = useState(['全部', '早场', '午场', '晚场', '经理场', '达人进播场']);

  const perfMetricOptions = ['时均GMV', '时均GSV', '时均退货率', '时均GMV ROI', '时均GSV ROI', '时均进入率', '时均转化率', '时均看播成本', '时均转粉率', '时均互动率'];
  const allAnchors = ['1号主播', '2号主播', '3号主播', '4号主播', '5号主播'];
  const allSessions = ['早场', '午场', '晚场', '通宵场', '经理场', '达人进播场'];

  // 八、千川看板局部状态
  const [qcLiveTrendMetric, setQcLiveTrendMetric] = useState('消耗');
  const qcLiveTrendOptions = ['消耗', '整体成交', '整体ROI', '净成交', '净ROI', '整体曝光次数', '整体观看次数'];

  // 8.2 推直播 24h 看板状态
  const [qc24hMetric, setQc24hMetric] = useState('消耗');

  // 8.2 直投和素材组合图局部筛选状态
  const [qcBarMetric, setQcBarMetric] = useState('整体消耗');
  const [qcLineMetric, setQcLineMetric] = useState('整体支付ROI');
  const [qcMaterialTypes, setQcMaterialTypes] = useState(['直播画面', '视频']);

  const qcBarMetricOptions = ['整体消耗', '整体成交金额', '净成交金额', '整体成交订单数', '整体成交订单成本', '整体千次展现费用', '基础消耗', '追投调控消耗', '追投调控成交金额', '整体展示次数', '整体点击次数'];
  const qcLineMetricOptions = ['消耗占比', '成交占比', '净成交ROI', '整体支付ROI', '追投调控支付ROI', '整体点击率', '整体转化率'];
  const qcMaterialTypeOptions = ['直播画面', '视频'];

  // 8.2 分素材表现 - 素材维度筛选器状态
  const [materialDimFilter, setMaterialDimFilter] = useState('产品');
  const materialDimOptions = ['产品', '素材名字（前三秒）', '达人/机构', '素材类型', '拍摄', '剪辑', '编导', '活动备注'];

  // 卡片总览 Tab 状态
  const [activeQcTab, setActiveQcTab] = useState('总体统计');

  // 指标定义配置 - 按照截图重构
  const snapshotHeaders = [
    { label: '直播号', color: 'gray' },
    { label: '直播GMV', color: 'gray', hasMom: true },
    { label: '直播GSV', color: 'gray', hasMom: true },
    { label: '直播退款金额', color: 'gray', hasMom: true },
    { label: '直播退款率', color: 'gray', hasMom: true },
    { label: '直播GSV占比', color: 'gray', hasMom: true },
    // 中间白色区域
    { label: 'CPM', color: 'white', hasMom: true },
    { label: '看播成本', color: 'white', hasMom: true },
    { label: '直播画面点击率（次数）', color: 'white', hasMom: true },
    { label: '直播画面转化率（次数）', color: 'white', hasMom: true },
    { label: '素材点击率（次数）', color: 'white', hasMom: true },
    { label: '直播开始时间', color: 'white', hasMom: true },
    { label: '直播结束时间', color: 'white', hasMom: true },
    { label: '直播时长（分钟）', color: 'white', hasMom: true },
    // 黄色快照区域
    { label: '直播间快照GMV', color: 'yellow', hasMom: true },
    { label: '直播间快照GSV', color: 'yellow', hasMom: true },
    { label: '直播间快照投放消耗', color: 'yellow', hasMom: true },
    { label: '快照GMV ROI', color: 'yellow', hasMom: true },
    { label: '快照GSV ROI', color: 'yellow', hasMom: true },
    { label: '直播间快照用户支付金额', color: 'yellow', hasMom: true },
    { label: '快照智能优惠券金额', color: 'yellow', hasMom: true },
    { label: '快照电商补贴金额', color: 'yellow', hasMom: true },
    { label: '直播间快照成交人数', color: 'yellow', hasMom: true },
    { label: '直播间快照成交订单数', color: 'yellow', hasMom: true },
    { label: '直播间快照成交件数', color: 'yellow', hasMom: true },
    { label: '快照客单价', color: 'yellow', hasMom: true },
    { label: '快照订单价', color: 'yellow', hasMom: true },
    { label: '直播间快照退款金额', color: 'yellow', hasMom: true },
    { label: '直播间快照退款人数', color: 'yellow', hasMom: true },
    { label: '直播间快照退款订单数', color: 'yellow', hasMom: true },
    { label: '快照退款率', color: 'yellow', hasMom: true },
    { label: '快照GPM', color: 'yellow', hasMom: true },
    { label: '直播间快照商品曝光人数', color: 'yellow', hasMom: true },
    { label: '直播间快照观看人数', color: 'yellow', hasMom: true },
    { label: '直播间快照点击人数', color: 'yellow', hasMom: true },
    { label: '直播间快照转化人数', color: 'yellow', hasMom: true },
    { label: '直播间快照曝光率(人数)', color: 'yellow', hasMom: true },
    { label: '直播间快照观看率(人数)', color: 'yellow', hasMom: true },
    { label: '直播间快照点击率(人数)', color: 'yellow', hasMom: true },
    { label: '直播间快照转化率(人数)', color: 'yellow', hasMom: true },
    { label: '直播间快照商品曝光次数', color: 'yellow', hasMom: true },
    { label: '直播间快照商品点击次数', color: 'yellow', hasMom: true },
    { label: '直播间快照商品点击率(曝光人数)', color: 'yellow', hasMom: true },
    { label: '快照商品点击率(点击人数)', color: 'yellow', hasMom: true },
    { label: '快照商品转化率(点击人数)', color: 'yellow', hasMom: true },
    { label: '快照商品转化率(曝光人数)', color: 'yellow', hasMom: true },
    { label: '直播间快照最高在线人数', color: 'yellow', hasMom: true },
    { label: '直播间快照平均在线人数', color: 'yellow', hasMom: true },
    { label: '快照新增粉丝数', color: 'yellow', hasMom: true },
    { label: '快照取关粉丝数', color: 'yellow', hasMom: true },
    { label: '快照观看老粉占比', color: 'yellow', hasMom: true },
    { label: '快照新加直播团人数', color: 'yellow', hasMom: true },
    { label: '快照新加购物团人数', color: 'yellow', hasMom: true },
    { label: '快照人均观看时长-分钟', color: 'yellow', hasMom: true },
    { label: '快照评论次数', color: 'yellow', hasMom: true },
    { label: '快照观看-互动率', color: 'yellow', hasMom: true },
    { label: '快照净成交金额', color: 'yellow', hasMom: true },
    { label: '快照净成交订单数', color: 'yellow', hasMom: true },
    { label: '快照1小时退款金额', color: 'yellow', hasMom: true },
    { label: '快照1小时退款人数', color: 'yellow', hasMom: true },
    { label: '快照1小时退款订单数', color: 'yellow', hasMom: true },
    { label: '快照1小时退款率', color: 'yellow', hasMom: true },
    { label: '快照带货商品数', color: 'yellow', hasMom: true },
  ];

  // 时段列表定义
  const timeSlots = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const hour = i.toString().padStart(2, '0');
      return `${hour}:00:00 - ${hour}:59:59`;
    });
  }, []);

  const activeAccountsForCharts = useMemo(() => {
    const list = filter.brand === '红之' ? ['红之官方旗舰店', '渠道1号', '渠道2号'] : ['TUCO官方旗舰店'];
    if (filter.accounts.includes('全部')) return list;
    return filter.accounts;
  }, [filter.brand, filter.accounts]);

  const dateLabels = useMemo(() => {
    return granularity === '日' ? ['01-01', '01-02', '01-03', '01-04', '01-05'] : ['2026-01', '2026-02', '2026-03', '2026-04'];
  }, [granularity]);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#475569'];

  // --- 数据生成逻辑 ---
  const module1Rows = useMemo(() => {
    const baseRows = activeAccountsForCharts.map(name => {
      const row: any[] = [name];
      snapshotHeaders.forEach((h, idx) => {
        if (idx === 0) return;
        const isRate = h.label.includes('率') || h.label.includes('ROI') || h.label.includes('占比');
        const raw = isRate ? (Math.random() * 10 + 5) : (Math.random() * 1000000 + 200000);
        const momRaw = (Math.random() * 10 - 5);
        row.push({ raw, isRate, display: isRate ? raw.toFixed(2) + '%' : formatNumber(raw) });
        if (h.hasMom) {
          row.push({ 
            raw: momRaw, 
            display: <span className={`font-bold ${momRaw >= 0 ? 'text-rose-500' : 'text-emerald-500'}`}>{momRaw.toFixed(2)}%</span>
          });
        }
      });
      return row;
    });
    const totalRow: any[] = [<span className="text-blue-600 font-black">总计</span>];
    let colIdx = 1;
    snapshotHeaders.forEach((h, idx) => {
      if (idx === 0) return;
      const isRate = h.label.includes('率') || h.label.includes('ROI') || h.label.includes('占比');
      let sum = 0;
      baseRows.forEach(r => sum += r[colIdx].raw);
      totalRow.push(isRate ? (sum / activeAccountsForCharts.length).toFixed(2) + '%' : formatNumber(sum));
      colIdx++;
      if (h.hasMom) {
        let momSum = 0;
        baseRows.forEach(r => momSum += r[colIdx].raw);
        const avgMom = momSum / activeAccountsForCharts.length;
        totalRow.push(<span className={`font-bold ${avgMom >= 0 ? 'text-rose-500' : 'text-emerald-500'}`}>{avgMom.toFixed(2)}%</span>);
        colIdx++;
      }
    });
    return [...baseRows.map(r => r.map(c => typeof c === 'object' ? c.display : c)), totalRow];
  }, [activeAccountsForCharts, snapshotHeaders]);

  const generateDataForMetric = (metric: string, rateMetric?: string) => {
    return dateLabels.map(date => {
      const row: any = { name: date };
      activeAccountsForCharts.forEach(acc => {
        const isRate = metric.includes('率') || metric.includes('ROI') || metric.includes('占比');
        row[`${acc}_val`] = isRate ? parseFloat((Math.random() * 5 + 5).toFixed(2)) : Math.floor(Math.random() * 200000 + 50000);
        if (rateMetric) row[`${acc}_rate`] = parseFloat((Math.random() * 8 + 4).toFixed(2));
      });
      return row;
    });
  };

  const salesTrendData = useMemo(() => generateDataForMetric(salesMetric, '退款率'), [dateLabels, activeAccountsForCharts, salesMetric]);
  const trafficTrendData = useMemo(() => generateDataForMetric(trafficValMetric, trafficRateMetric), [dateLabels, activeAccountsForCharts, trafficValMetric, trafficRateMetric]);
  const retentionTrendData = useMemo(() => generateDataForMetric(retentionMetric), [dateLabels, activeAccountsForCharts, retentionMetric]);
  const followerTrendData = useMemo(() => generateDataForMetric(followerMetric), [dateLabels, activeAccountsForCharts, followerMetric]);

  const timeSlotTrendData = useMemo(() => {
    const isRate = (m: string) => ['退款率', '进入率', '转化率', 'ROI'].some(k => m.includes(k));
    
    return timeSlots.map((slot, index) => {
      const curveFactor = Math.exp(-Math.pow(index - 20, 2) / 60) + 0.15;
      
      const getVal = (metric: string, isContrast: boolean) => {
        const isR = isRate(metric);
        let base = isR ? (Math.random() * 2 + 6) : (Math.random() * 150000 + 50000);
        base *= (curveFactor * 2);
        if (isContrast) base *= (Math.random() * 0.3 + 0.8);
        return parseFloat(base.toFixed(2));
      };

      return {
        name: `${index.toString().padStart(2, '0')}:00`,
        leftCurrent: getVal(leftTimeMetric, false),
        leftContrast: getVal(leftTimeMetric, true),
        rightCurrent: getVal(rightTimeMetric, false),
        rightContrast: getVal(rightTimeMetric, true),
      };
    });
  }, [timeSlots, leftTimeMetric, rightTimeMetric]);

  const timeSlotDetailRows = useMemo(() => {
    const headersExcludeSlot = snapshotHeaders.slice(1);
    // 根据选择的时段进行过滤
    const visibleTimeSlots = selectedTimeSlots.includes('全部') 
      ? timeSlots 
      : timeSlots.filter(s => selectedTimeSlots.includes(s));

    return visibleTimeSlots.map(slot => {
      const row: any[] = [slot, '60m'];
      headersExcludeSlot.forEach(h => {
        const isRate = h.label.includes('率') || h.label.includes('ROI') || h.label.includes('占比');
        const val = isRate ? (Math.random() * 10 + 5).toFixed(2) + '%' : formatNumber(Math.random() * 150000);
        row.push(val);
        if (h.hasMom) {
          const rawMom = (Math.random() * 10 - 5);
          row.push(<span className={rawMom >= 0 ? 'text-rose-500' : 'text-emerald-500'}>{rawMom.toFixed(2)}%</span>);
        }
      });
      return row;
    });
  }, [timeSlots, selectedTimeSlots, snapshotHeaders]);

  const module2DetailRows = useMemo(() => {
    return dateLabels.map(date => {
      const row: any[] = [date];
      snapshotHeaders.slice(1).forEach((h) => {
        const isRate = h.label.includes('率') || h.label.includes('ROI') || h.label.includes('占比');
        const val = isRate ? (Math.random() * 10 + 5).toFixed(2) + '%' : formatNumber(Math.random() * 500000);
        row.push(val);
        if (h.hasMom) {
          const mom = (Math.random() * 10 - 5).toFixed(2) + '%';
          row.push(<span className={parseFloat(mom) >= 0 ? 'text-rose-500' : 'text-emerald-500'}>{mom}</span>);
        }
      });
      return row;
    });
  }, [dateLabels, snapshotHeaders]);

  // 修改：开播次数逻辑，按时间粒度聚合展示
  const moduleSessionDetailRows = useMemo(() => {
    return dateLabels.map(date => {
      // 模拟对应粒度下的开播次数数值：日粒度 3-5次，月粒度 100-150次
      const count = granularity === '日' ? Math.floor(Math.random() * 3 + 3) : Math.floor(Math.random() * 50 + 100);
      const row: any[] = [date, <span className="font-mono text-blue-600 font-bold">{count}</span>];
      
      snapshotHeaders.slice(1).forEach((h) => {
        const isRate = h.label.includes('率') || h.label.includes('ROI') || h.label.includes('占比');
        // 数值随粒度聚合，日粒度模拟20w左右，月粒度模拟500w左右
        const baseVal = granularity === '日' ? 200000 : 5000000;
        const val = isRate ? (Math.random() * 10 + 5).toFixed(2) + '%' : formatNumber(Math.random() * baseVal);
        row.push(val);
        if (h.hasMom) {
          const mom = (Math.random() * 12 - 6).toFixed(2) + '%';
          row.push(<span className={parseFloat(mom) >= 0 ? 'text-rose-500' : 'text-emerald-500'}>{mom}</span>);
        }
      });
      return row;
    });
  }, [dateLabels, granularity, snapshotHeaders]);

  const sessionTableHeaders = [
    '时间', '排班场次', '直播时长(时段)', '时段直播GMV(快照)', '昨日同时段GMV(快照)', '同时段GMV环比(快照)', '时段GSV(快照)', 
    '同时段GSV环比(快照)', // 新增表头项
    '时段投放消耗(快照)', 
    '时段GMV ROI(快照)', '时段GSV ROI(快照)', '时段用户支付金额(快照)', '时段智能优惠券金额(快照)', '时段电商补贴金额(快照)', '时段成交人数(快照)', 
    '时段成交订单数(快照)', '时段客单价(快照)', '时段订单价(快照)', '时段退款金额(快照)', '时段退款人数(快照)', '时段退货率(快照)', 
    '时段看播成本(快照)', '时段直播曝光人数(快照)', '昨日同时段曝光人数(快照)', '同时段曝光人数环比(快照)', '时段观看人数(快照)', 
    '时段直播间点击率(快照)', '时段直播间转化率(快照)', '昨日同时段转化率(快照)', '同时段转化率环比(快照)', '时段商品曝光人数(快照)', 
    '时段商品点击人数(快照)', '时段商品点击率(快照)', '时段商品转化率(快照)'
  ];

  const sessionDataRows = useMemo(() => {
    const allSessions = ['早场', '午场', '晚场', '经理场', '达人进播场'];
    const filteredSessions = filter.sessions.includes('全部') ? allSessions : allSessions.filter(s => filter.sessions.includes(s));

    return filteredSessions.map(s => {
      const gmv = Math.random() * 200000 + 50000;
      const lastGmv = gmv * (1 + (Math.random() * 0.2 - 0.1));
      const gsv = gmv * 0.82;
      return [
        startDate, s, '240m', formatNumber(gmv), formatNumber(lastGmv), 
        <span className={gmv >= lastGmv ? 'text-rose-500' : 'text-emerald-500'}>
          {gmv >= lastGmv ? '↑' : '↓'} {Math.abs(((gmv - lastGmv) / lastGmv * 100)).toFixed(2)}%
        </span>,
        formatNumber(gsv), 
        <span className="text-rose-500 font-bold">↑ 8.2%</span>, // 同时段GSV环比
        formatNumber(gmv * 0.15), (Math.random() * 2 + 3).toFixed(2), (Math.random() * 2 + 2).toFixed(2),
        formatNumber(gmv * 0.95), formatNumber(gmv * 0.05), formatNumber(gmv * 0.02), '1,420', '1,560', '125.40', '118.20',
        formatNumber(gmv * 0.14), '185', '14.2%', '0.85', '125,000', '118,000', '↑ 5.9%', '32,000', '4.5%', '1.2%', '1.1%', '↑ 0.1%', '85,000', '12,000', '14.1%', '10.2%'
      ];
    });
  }, [startDate, filter.sessions]);

  const sessionTimeDataRows = useMemo(() => {
    const data: any[][] = [];
    const morningSlots = ['04:00:00 - 04:59:59', '05:00:00 - 05:59:59', '06:00:00 - 06:59:59', '07:00:00 - 07:59:59', '08:00:00 - 08:59:59'];
    
    const allSessions = ['早场', '午场', '晚场', '经理场', '达人进播场'];
    const filteredSessions = filter.sessions.includes('全部') ? allSessions : allSessions.filter(s => filter.sessions.includes(s));

    const filteredSlots = selectedSessionTimeSlots.includes('全部') 
      ? morningSlots 
      : morningSlots.filter(s => selectedSessionTimeSlots.includes(s));

    filteredSessions.forEach(session => {
        filteredSlots.forEach(slot => {
            const gmv = Math.random() * 50000 + 10000;
            const lastGmv = gmv * 0.95;
            data.push([
              startDate, session, <span className="text-rose-500 font-bold bg-rose-50 px-2 py-0.5 rounded">{slot}</span>, '60m', 
              formatNumber(gmv), formatNumber(lastGmv), '↑ 5.2%', formatNumber(gmv * 0.8), 
              '↑ 4.8%', // 同时段GSV环比(快照)
              formatNumber(gmv * 0.2), 
              '4.15', '3.50', formatNumber(gmv * 0.9), '240', '120', '210', '142', '115', '850', '12', '12.5%', '0.92', 
              '25,000', '22,000', '↑ 13.6%', '4,500', '3.8%', '1.4%', '1.3%', '↑ 0.1%', '15,000', '2,400', '16.0%', '11.2%'
            ]);
          });
    });
    return data;
  }, [startDate, filter.sessions, selectedSessionTimeSlots]);

  // 修改：在表头添加“同时段GSV环比(快照)”
  const anchorSnapshotHeaders = [
    '主播', '排班场次', '直播时长(时段)', '时段直播GMV(快照)', '昨日同时段GMV(快照)', '同时段GMV环比(快照)', '时段GSV(快照)', 
    '同时段GSV环比(快照)', // 新增表头项
    '时段投放消耗(快照)', '时段GMV ROI(快照)', '时段GSV ROI(快照)', '时段用户支付金额(快照)', '时段智能优惠券金额(快照)', 
    '时段电商补贴金额(快照)', '时段成交人数(快照)', '时段成交订单数(快照)', '时段客单价(快照)', '时段订单价(快照)', 
    '时段退款金额(快照)', '时段退款人数(快照)', '时段退货率(快照)', '时段看播成本(快照)', '时段直播曝光人数(快照)', 
    '昨日同时段曝光人数(快照)', '同时段曝光人数环比(快照)', '时段观看人数(快照)', '时段直播间点击率(快照)', 
    '时段直播间转化率(快照)', '昨日同时段转化率(快照)', '同时段转化率环比(快照)', '时段商品曝光人数(快照)', 
    '时段商品点击人数(快照)', '时段商品点击率(快照)', '时段商品转化率(快照)'
  ];

  const anchorSnapshotRows = useMemo(() => {
    const anchors = [
      { name: '1号主播', session: '早场', duration: '10', gmv: '2000' },
      { name: '1号主播', session: '午场', duration: '100', gmv: '20000' },
      { name: '1号主播', session: '晚场', duration: '120', gmv: '35000' },
      { name: '1号主播', session: '达人进播场', duration: '60', gmv: '12000' },
      { name: '2号主播', session: '早场', duration: '50', gmv: '8000' },
      { name: '2号主播', session: '午场', duration: '-', gmv: '200' },
      { name: '2号主播', session: '晚场', duration: '-', gmv: '200' },
      { name: '2号主播', session: '达人进播场', duration: '30', gmv: '5000' },
      { name: '3号主播', session: '早场', duration: '40', gmv: '6500' },
      { name: '3号主播', session: '午场', duration: '80', gmv: '15000' },
      { name: '3号主播', session: '晚场', duration: '150', gmv: '48000' },
      { name: '3号主播', session: '达人进播场', duration: '20', gmv: '3000' },
      { name: '4号主播', session: '早场', duration: '60', gmv: '7500' },
      { name: '5号主播', session: '晚场', duration: '120', gmv: '32000' },
    ];

    return anchors
      .filter(a => (filter.sessions.includes('全部') || filter.sessions.includes(a.session)) && 
                  (filter.anchors.includes('全部') || filter.anchors.includes(a.name)))
      .map(a => {
        const gmvVal = parseFloat(a.gmv.replace(/,/g, ''));
        const lastGmv = gmvVal * 0.9;
        return [
          <span className="font-bold text-slate-800">{a.name}</span>, a.session, a.duration, formatNumber(gmvVal), formatNumber(lastGmv), 
          <span className="text-rose-500 font-bold">↑ 11.1%</span>, formatNumber(gmvVal * 0.8), 
          <span className="text-rose-500 font-bold">↑ 10.5%</span>, // 新增对应数据位
          formatNumber(gmvVal * 0.2), 
          '4.00', '3.20', formatNumber(gmvVal * 0.9), formatNumber(gmvVal * 0.05), '100', '240', '120', '125.0', '118.0', 
          formatNumber(gmvVal * 0.1), '12', '12.4%', '0.88', '12,500', '11,000', '↑ 13.6%', '4,500', '4.2%', '1.5%', '1.4%', '↑ 0.1%', '8,500', '1,200', '14.1%', '10.5%'
        ];
      });
  }, [filter.sessions, filter.anchors]);

  // --- 四、直播渠道流量 数据模拟 ---
  const channelCompareData = useMemo(() => {
    return trafficChannels.map(ch => ({
      name: ch,
      val: Math.floor(Math.random() * 500000 + 100000),
      rate: parseFloat((Math.random() * 15 + 5).toFixed(2))
    }));
  }, []);

  const channelContrastCompareData = useMemo(() => {
    return trafficChannels.map(ch => ({
      name: ch,
      val: Math.floor(Math.random() * 450000 + 80000),
      rate: parseFloat((Math.random() * 12 + 4).toFixed(2))
    }));
  }, []);

  const channelTrendSeriesData = useMemo(() => {
    return dateLabels.map(date => ({
      name: date,
      val: Math.floor(Math.random() * 1500000 + 500000),
      rate: parseFloat((Math.random() * 10 + 5).toFixed(2))
    }));
  }, [dateLabels]);

  const channelContrastTrendSeriesData = useMemo(() => {
    return dateLabels.map(date => ({
      name: date,
      val: Math.floor(Math.random() * 1200000 + 400000),
      rate: parseFloat((Math.random() * 8 + 4).toFixed(2))
    }));
  }, [dateLabels]);

  // 新增：各渠道场次流量对比数据
  const channelSessionCompareData = useMemo(() => {
    return trafficChannels.map(ch => ({
      name: ch,
      val: Math.floor(Math.random() * 300000 + 50000),
      rate: parseFloat((Math.random() * 10 + 3).toFixed(2))
    }));
  }, []);

  const channelContrastSessionCompareData = useMemo(() => {
    return trafficChannels.map(ch => ({
      name: ch,
      val: Math.floor(Math.random() * 250000 + 40000),
      rate: parseFloat((Math.random() * 8 + 2).toFixed(2))
    }));
  }, []);

  const channelSessionTrendData = useMemo(() => {
    return dateLabels.map(date => ({
      name: date,
      val: Math.floor(Math.random() * 100000 + 50000),
      rate: parseFloat((Math.random() * 8 + 2).toFixed(2))
    }));
  }, [dateLabels]);

  const channelContrastSessionTrendData = useMemo(() => {
    return dateLabels.map(date => ({
      name: date,
      val: Math.floor(Math.random() * 80000 + 40000),
      rate: parseFloat((Math.random() * 6 + 1.5).toFixed(2))
    }));
  }, [dateLabels]);

  // --- 六、主播场控表现力趋势图数据生成 ---
  const activePerfAnchors = useMemo(() => {
    if (selectedPerfAnchors.includes('全部')) return allAnchors;
    return selectedPerfAnchors;
  }, [selectedPerfAnchors]);

  const activePerfSessions = useMemo(() => {
    if (selectedPerfSessions.includes('全部')) return allSessions;
    return selectedPerfSessions;
  }, [selectedPerfSessions]);

  const perfDataBySession = useMemo(() => {
    return activePerfSessions.map(session => {
      const row: any = { name: session };
      activePerfAnchors.forEach(anchor => {
        const isRate = perfMetric.includes('率') || perfMetric.includes('ROI');
        row[anchor] = isRate ? parseFloat((Math.random() * 5 + 5).toFixed(2)) : Math.floor(Math.random() * 10000 + 5000);
      });
      return row;
    });
  }, [perfMetric, activePerfAnchors, activePerfSessions]);

  const perfDataByAnchor = useMemo(() => {
    return activePerfAnchors.map(anchor => {
      const row: any = { name: anchor };
      activePerfSessions.forEach(session => {
        const isRate = perfMetric.includes('率') || perfMetric.includes('ROI');
        row[session] = isRate ? parseFloat((Math.random() * 5 + 5).toFixed(2)) : Math.floor(Math.random() * 10000 + 5000);
      });
      return row;
    });
  }, [perfMetric, activePerfAnchors, activePerfSessions]);

  // --- 八、千川看板数据生成 ---
  const qcCardOverviewData = {
    overall: [
      { label: '整体消耗', value: 1254800, yoy: '↑ 15.2%', mom: '↑ 8.4%' },
      { label: '整体成交金额', value: 4582000, yoy: '↑ 12.1%', mom: '↑ 5.5%' },
      { label: '智能优惠券', value: 124500, yoy: '↑ 10.4%', mom: '↑ 5.2%' },
      { label: '实际成交金额', value: 4328000, yoy: '↑ 11.8%', mom: '↑ 6.1%' },
      { label: '电商补贴', value: 85400, yoy: '↑ 9.5%', mom: '↑ 4.4%' },
      { label: '整体支付ROI', value: 3.65, yoy: '↑ 0.12', mom: '↘ 0.05' },
      { label: '净成交金额', value: 3850000, yoy: '↑ 10.5%', mom: '↑ 4.2%' },
      { label: '净成交ROI', value: 3.07, yoy: '↑ 0.08', mom: '↘ 0.02' }
    ],
    live: [
      { label: '整体消耗', value: 854000, yoy: '↑ 18.2%', mom: '↑ 12.1%', labelColorClass: 'text-blue-600' },
      { label: '整体成交金额', value: 3250000, yoy: '↑ 14.5%', mom: '↑ 9.2%', labelColorClass: 'text-blue-600' },
      { label: '智能优惠券', value: 85000, yoy: '↑ 12.1%', mom: '↑ 7.2%', labelColorClass: 'text-blue-600' },
      { label: '实际成交金额', value: 3085000, yoy: '↑ 13.2%', mom: '↑ 8.5%', labelColorClass: 'text-blue-600' },
      { label: '电商补贴', value: 58000, yoy: '↑ 10.5%', mom: '↑ 5.1%', labelColorClass: 'text-blue-600' },
      { label: '整体支付ROI', value: 3.81, yoy: '↑ 0.15', mom: '↘ 0.08', labelColorClass: 'text-blue-600' },
      { label: '净成交金额', value: 2750000, yoy: '↑ 11.2%', mom: '↑ 5.1%', labelColorClass: 'text-blue-600' },
      { label: '净成交ROI', value: 3.22, yoy: '↑ 0.10', mom: '↘ 0.04', labelColorClass: 'text-blue-600' }
    ],
    product: [
      { label: '整体消耗', value: 400800, yoy: '↑ 9.5%', mom: '↑ 4.2%', labelColorClass: 'text-emerald-600' },
      { label: '整体成交金额', value: 1332000, yoy: '↑ 7.8%', mom: '↑ 3.1%', labelColorClass: 'text-emerald-600' },
      { label: '智能优惠券', value: 39500, yoy: '↑ 8.4%', mom: '↑ 3.2%', labelColorClass: 'text-emerald-600' },
      { label: '实际成交金额', value: 1243000, yoy: '↑ 8.2%', mom: '↑ 4.4%', labelColorClass: 'text-emerald-600' },
      { label: '电商补贴', value: 27400, yoy: '↑ 7.1%', mom: '↑ 2.8%', labelColorClass: 'text-emerald-600' },
      { label: '整体支付ROI', value: 3.32, yoy: '↑ 0.08', mom: '↑ 0.02', labelColorClass: 'text-emerald-600' },
      { label: '净成交金额', value: 1100000, yoy: '↑ 6.4%', mom: '↑ 2.5%', labelColorClass: 'text-emerald-600' },
      { label: '净成交ROI', value: 2.74, yoy: '↑ 0.05', mom: '↑ 0.01', labelColorClass: 'text-emerald-600' }
    ]
  };

  const qcLiveTrendData = useMemo(() => dateLabels.map(date => {
    const row: any = { name: date };
    activeAccountsForCharts.forEach(acc => {
      row[acc] = Math.random() * 50000 + 10000;
    });
    return row;
  }), [dateLabels, activeAccountsForCharts]);

  const contrastDateLabels = useMemo(() => granularity === '日' ? ['12-01', '12-02', '12-03', '12-04', '12-05'] : ['2025-01', '2025-02', '2025-03', '2025-04'], [granularity]);
  const qcContrastTrendData = useMemo(() => contrastDateLabels.map(date => {
    const row: any = { name: date };
    activeAccountsForCharts.forEach(acc => {
      row[acc] = Math.random() * 45000 + 8000;
    });
    return row;
  }), [contrastDateLabels, activeAccountsForCharts]);

  const qc24hData = useMemo(() => {
    return timeSlots.map((slot, index) => {
      const row: any = { name: `${index.toString().padStart(2, '0')}:00` };
      const isRate = qc24hMetric.includes('ROI') || qc24hMetric.includes('率');
      activeAccountsForCharts.forEach(acc => {
        const factor = Math.exp(-Math.pow(index - 20, 2) / 60) + 0.15;
        row[acc] = isRate ? parseFloat((Math.random() * 5 + 3).toFixed(2)) : Math.floor((Math.random() * 5000 + 2000) * factor);
      });
      return row;
    });
  }, [timeSlots, activeAccountsForCharts, qc24hMetric]);

  const qcContrast24hData = useMemo(() => {
    return timeSlots.map((slot, index) => {
      const row: any = { name: `${index.toString().padStart(2, '0')}:00` };
      const isRate = qc24hMetric.includes('ROI') || qc24hMetric.includes('率');
      activeAccountsForCharts.forEach(acc => {
        const factor = Math.exp(-Math.pow(index - 20, 2) / 60) + 0.12;
        row[acc] = isRate ? parseFloat((Math.random() * 4 + 2.5).toFixed(2)) : Math.floor((Math.random() * 4500 + 1500) * factor);
      });
      return row;
    });
  }, [timeSlots, activeAccountsForCharts, qc24hMetric]);

  const generateMaterialComboData = (labels: string[]) => {
    return labels.map(label => {
      const row: any = { name: label };
      const accFactor = activeAccountsForCharts.length;
      qcMaterialTypes.forEach(type => {
        const barVal = (Math.random() * 50000 + 50000) * accFactor;
        const lineVal = Math.random() * 5 + 2;
        row[`${type}_bar`] = parseFloat(barVal.toFixed(2));
        row[`${type}_line`] = parseFloat(lineVal.toFixed(2));
      });
      return row;
    });
  };

  const qcMaterialCurrentData = useMemo(() => generateMaterialComboData(dateLabels), [dateLabels, activeAccountsForCharts, qcMaterialTypes, qcBarMetric, qcLineMetric]);
  const qcMaterialContrastData = useMemo(() => generateMaterialComboData(contrastDateLabels), [contrastDateLabels, activeAccountsForCharts, qcMaterialTypes, qcBarMetric, qcLineMetric]);

  const qcMaterialSummaryRows = useMemo(() => {
    const rows: any[][] = [];
    const periods = ['当期时段', '对照时段'];

    qcMaterialTypes.forEach(type => {
      periods.forEach(p => {
        const isContrast = p === '对照时段';
        const factor = isContrast ? 0.82 : 1.0;
        const vFactor = type === '视频' ? 0.75 : 1.0;
        
        const spend = (Math.random() * 100000 + 300000) * factor * vFactor;
        const gmv = spend * (Math.random() * 1.5 + 2.5);
        const netGmv = gmv * 0.84;
        const orders = Math.floor(gmv / (Math.random() * 40 + 100));
        const imps = spend * (Math.random() * 500 + 800);
        const clicks = imps * (Math.random() * 0.04 + 0.02);
        const baseSpend = spend * 0.65;
        const adjSpend = spend * 0.35;
        const adjGmv = gmv * 0.42;

        rows.push([
          <span className={isContrast ? "text-slate-500" : "text-blue-600 font-bold"}>{p}</span>,
          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[11px] font-bold">{type}</span>,
          formatNumber(gmv),
          formatNumber(spend),
          formatNumber(netGmv),
          formatNumber(orders),
          (spend / (orders || 1)).toFixed(2),
          ((spend / imps) * 1000).toFixed(2),
          formatNumber(baseSpend),
          formatNumber(adjSpend),
          formatNumber(adjGmv),
          formatNumber(imps),
          formatNumber(clicks),
          (type === '视频' ? '38.5%' : '61.5%'),
          (type === '视频' ? '35.2%' : '64.8%'),
          (netGmv / spend).toFixed(2),
          (gmv / spend).toFixed(2),
          (adjGmv / adjSpend).toFixed(2),
          (clicks / imps * 100).toFixed(2) + '%',
          (orders / clicks * 100).toFixed(2) + '%'
        ]);
      });
    });
    return rows;
  }, [qcMaterialTypes]);

  const materialPerfHeaders = [
    materialDimFilter, '素材条数', '整体消耗', '消耗占比', '整体成交金额', '成交占比', '整体支付ROI', 
    '净成交金额', '净成交ROI', '整体成交订单数', '整体成交订单成本', '整体千次展现费用', 
    '基础消耗', '追投调控消耗', '追投调控成交金额', '追投调控支付ROI', 
    '整体展示次数', '整体点击次数', '整体点击率', '整体转化率'
  ];

  const materialPerfRows = useMemo(() => {
    const getDimValues = (dim: string) => {
      if (dim === '产品') return ['洁面乳', '卸妆油', '面霜', '精华', '眼霜'];
      if (dim === '素材名字（前三秒）') return ['开场高能测评', '沉浸式护肤开始', '皮肤问题自测', '年度红黑榜', '主播诚意推荐'];
      if (dim === '达人/机构') return ['无忧传媒-张某', '愿景娱乐-李某', '星辉文化-王某', '火聚-赵某', '香蕉快拍-陈某'];
      if (dim === '素材类型') return [
        '混剪-活动', '混剪-机制', '混剪-种草', '混剪-营销号', '混剪-热点', '混剪-科普', '混剪-创意创意', '混剪-直播预热',
        '模特拍摄-机制', '模特拍摄-种草', '模特拍摄-热点', '模特拍摄-直播预热', '模特拍摄-使用教程',
        '产品快拍-机制', '产品快拍-种草', '产品快拍-沉浸式', '产品快拍-开箱', '产品快拍-卡点',
        'koc-种草', 'koc-痛点'
      ];
      if (dim === '拍摄') return ['摄影组A', '摄影组B', '摄影组C', '三方外包', '达人自主拍摄'];
      if (dim === '剪辑') return ['剪辑师A', '剪辑师B', '剪辑师C', '剪辑师D', '剪辑师E'];
      if (dim === '编导') return ['编导甲', '编导乙', '编导丙', '编导丁', '编导戊'];
      if (dim === '活动备注') return ['双11大促', '品牌周年庆', '新品首发', '日常种草', '年货节预热'];
      return ['默认维度'];
    };

    return getDimValues(materialDimFilter).map(val => [
      <span className="font-bold text-slate-800">{val}</span>,
      Math.floor(Math.random() * 50 + 10),
      formatNumber(Math.random() * 100000 + 20000),
      (Math.random() * 20 + 5).toFixed(2) + '%',
      formatNumber(Math.random() * 400000 + 80000),
      (Math.random() * 20 + 5).toFixed(2) + '%',
      (Math.random() * 2 + 2).toFixed(2),
      formatNumber(Math.random() * 320000 + 60000),
      (Math.random() * 2 + 1.5).toFixed(2),
      Math.floor(Math.random() * 3000 + 500),
      (Math.random() * 50 + 40).toFixed(2),
      (Math.random() * 40 + 20).toFixed(2),
      formatNumber(Math.random() * 70000 + 10000),
      formatNumber(Math.random() * 30000 + 5000),
      formatNumber(Math.random() * 120000 + 20000),
      (Math.random() * 1.5 + 2).toFixed(2),
      formatNumber(Math.random() * 1000000 + 500000),
      formatNumber(Math.random() * 80000 + 10000),
      (Math.random() * 5 + 5).toFixed(2) + '%',
      (Math.random() * 2 + 1.5).toFixed(2) + '%'
    ]);
  }, [materialDimFilter]);

  const materialDetailHeaders = [
    '时间', '视频ID', '整体消耗', '整体成交金额', '整体支付ROI', '净成交金额', '净成交ROI', 
    '整体成交订单数', '整体成交订单成本', '整体千次展现费用', '基础消耗', '追投调控消耗', 
    '追投调控成交金额', '追投调控支付ROI', '整体展示次数', '整体点击次数', '整体点击率', '3秒播放率', '完播率', '整体转化率'
  ];

  const materialDetailRows = useMemo(() => {
    const ids = ['V_29381', 'V_10293', 'V_44921', 'V_88231', 'V_77412', 'V_66219'];
    const rows: any[][] = [];
    dateLabels.forEach(date => {
      ids.forEach(id => {
        const spend = Math.random() * 10000 + 5000;
        const gmv = spend * (Math.random() * 2 + 3);
        const netGmv = gmv * 0.85;
        rows.push([
          date, 
          <span className="font-bold text-blue-600">{id}</span>,
          formatNumber(spend),
          formatNumber(gmv),
          (gmv / spend).toFixed(2),
          formatNumber(netGmv),
          (netGmv / spend).toFixed(2),
          Math.floor(gmv / 125),
          (spend / (gmv / 125)).toFixed(2),
          (Math.random() * 20 + 30).toFixed(2),
          formatNumber(spend * 0.7),
          formatNumber(spend * 0.3),
          formatNumber(gmv * 0.4),
          (gmv * 0.4 / (spend * 0.3)).toFixed(2),
          formatNumber(Math.random() * 500000 + 100000),
          formatNumber(Math.random() * 20000 + 5000),
          (Math.random() * 5 + 5).toFixed(2) + '%',
          (Math.random() * 20 + 40).toFixed(2) + '%', 
          (Math.random() * 10 + 5).toFixed(2) + '%',  
          (Math.random() * 2 + 1).toFixed(2) + '%'
        ]);
      });
    });
    return rows;
  }, [dateLabels]);

  const promoteCommonHeaders = [
    '品类', '整体消耗', '整体成交金额', '整体支付ROI', '用户实际支付金额', '整体成交智能优惠券金额', '电商平台补贴金额', '整体成交订单数', '整体成交订单成本', '净成交金额', '净成交ROI', '整体展示次数', '整体点击次数', '整体点击率', '整体转化率', '1小时内退款订单数', '1小时内退款金额', '1小时内退款率'
  ];

  const generatePromoteRows = (dimValues: string[]) => {
    return dimValues.map(val => {
      const spend = Math.random() * 200000 + 50000;
      const gmv = spend * (Math.random() * 2 + 2.5);
      const orders = Math.floor(gmv / (Math.random() * 50 + 100));
      return [
        <span className="font-bold text-slate-800">{val}</span>,
        formatNumber(spend),
        formatNumber(gmv),
        (gmv / spend).toFixed(2),
        formatNumber(gmv * 0.92),
        formatNumber(gmv * 0.05),
        formatNumber(gmv * 0.03),
        formatNumber(orders),
        (spend / (orders || 1)).toFixed(2),
        formatNumber(gmv * 0.82),
        (gmv * 0.82 / spend).toFixed(2),
        formatNumber(Math.random() * 2000000 + 1000000),
        formatNumber(Math.random() * 15000 + 50000),
        (Math.random() * 5 + 5).toFixed(2) + '%',
        (Math.random() * 2 + 1.5).toFixed(2) + '%',
        Math.floor(orders * 0.12),
        formatNumber(gmv * 0.12),
        '12.00%'
      ];
    });
  };

  const categoryAnalysisRows = useMemo(() => generatePromoteRows(['洁面', '卸妆', '面霜', '精华', '眼霜', '面膜']), []);
  const accountPromoteRows = useMemo(() => generatePromoteRows(['红之官方旗舰店', '渠道1号', '渠道2号', '内容电商-红之']), []);

  return (
    <div className="space-y-6 pb-12">
      <FilterBar>
        <SegmentedControl label="时间粒度" options={['日', '周', '月', '季', '半年', '年']} value={granularity} onChange={setGranularity} />
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-2">
            <label className="text-[11px] font-bold text-slate-500">时间范围</label>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg h-7 px-2">
              <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="text-[10px] font-bold text-slate-700 outline-none w-24 bg-transparent cursor-pointer" />
              <span className="text-slate-300 mx-1">-</span>
              <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="text-[10px] font-bold text-slate-700 outline-none w-24 bg-transparent cursor-pointer" />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <label className="text-[11px] font-bold text-blue-500">对比范围</label>
            <div className="flex items-center bg-white border border-blue-100 rounded-lg h-7 px-2 ring-1 ring-blue-50">
              <input type="date" value={contrastStartDate} onChange={e => setContrastStartDate(e.target.value)} className="text-[10px] font-bold text-blue-700 outline-none w-24 bg-transparent cursor-pointer" />
              <span className="text-blue-300 mx-1">-</span>
              <input type="date" value={contrastEndDate} onChange={e => setContrastEndDate(e.target.value)} className="text-[10px] font-bold text-blue-700 outline-none w-24 bg-transparent cursor-pointer" />
            </div>
          </div>
        </div>
        <Select label="品牌" value={filter.brand} options={BRANDS} onChange={handleBrandChange} />
        <MultiSelect label="排班场次" options={sessionOptions} selectedValues={filter.sessions} onChange={v => setFilter({...filter, sessions: v})} />
        <MultiSelect label="主播" options={anchorOptions} selectedValues={filter.anchors} onChange={v => setFilter({...filter, anchors: v})} />
        <MultiSelect label="直播账号" options={accountOptions} selectedValues={filter.accounts} onChange={v => setFilter({...filter, accounts: v})} />
      </FilterBar>

      <Section title="一、直播快照成交">
        <div className="space-y-4">
          <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center">
            <Info className="text-red-500 mr-2 shrink-0" size={18} />
            <span className="text-red-600 font-bold text-sm italic">该模块的非快照指标取数于抖音罗盘-交易板块-近60天每日滚动更新数据。</span>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="min-w-full text-[11px] text-left border-collapse table-auto">
                <thead>
                  <tr className="border-b border-slate-200">
                    {snapshotHeaders.map((h, i) => (
                      <React.Fragment key={i}>
                        <th className={`px-4 py-3 font-bold whitespace-nowrap sticky top-0 z-30 shadow-[0_1px_0_rgba(0,0,0,0.05)] ${h.color === 'gray' ? 'bg-slate-400 text-white' : h.color === 'yellow' ? 'bg-[#FFF9C4] text-slate-800' : 'bg-white text-slate-800'}`}>
                          {h.label}
                        </th>
                        {h.hasMom && (
                          <th className={`px-4 py-3 font-bold whitespace-nowrap sticky top-0 z-30 shadow-[0_1px_0_rgba(0,0,0,0.05)] ${h.color === 'gray' ? 'bg-slate-300 text-slate-700' : h.color === 'yellow' ? 'bg-[#FFF59D] text-slate-800' : 'bg-slate-50 text-slate-700'}`}>
                            {h.label} 环比
                          </th>
                        )}
                      </React.Fragment>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {module1Rows.map((row, i) => (
                    <tr key={i} className={`hover:bg-blue-50/30 transition-colors ${i === module1Rows.length - 1 ? 'bg-slate-50/50 font-bold' : ''}`}>
                      {row.map((cell, j) => (
                        <td key={j} className={`px-4 py-2.5 whitespace-nowrap border-r border-slate-50 last:border-0 ${j === 0 ? 'font-bold bg-white sticky left-0 z-20 shadow-[1px_0_0_rgba(0,0,0,0.05)]' : 'text-slate-600'}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Section>

      <Section title="二、账号直播快照成交">
        <div className="space-y-6">
          {/* 表格移至上方 */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center">
              <BarChart3 size={16} className="mr-2 text-slate-500" />
              <span className="text-[13px] font-bold text-slate-700">账号直播快照成交明细 (按时间轴分布)</span>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="min-w-full text-[11px] text-left border-collapse table-auto">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="px-4 py-3 font-bold whitespace-nowrap sticky left-0 z-40 bg-slate-400 text-white">时间</th>
                    {snapshotHeaders.slice(1).map((h, i) => (
                      <React.Fragment key={i}>
                        <th className={`px-4 py-3 font-bold whitespace-nowrap sticky top-0 z-30 ${h.color === 'gray' ? 'bg-slate-400 text-white' : h.color === 'yellow' ? 'bg-[#FFF9C4] text-slate-800' : 'bg-white text-slate-800'}`}>
                          {h.label}
                        </th>
                        {h.hasMom && (
                          <th className={`px-4 py-3 font-bold whitespace-nowrap sticky top-0 z-30 ${h.color === 'gray' ? 'bg-slate-300 text-slate-700' : h.color === 'yellow' ? 'bg-[#FFF59D] text-slate-800' : 'bg-slate-50 text-slate-700'}`}>
                            {h.label} 环比
                          </th>
                        )}
                      </React.Fragment>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {module2DetailRows.map((row, i) => (
                    <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-4 py-2.5 whitespace-nowrap border-r border-slate-50 last:border-0 ${j === 0 ? 'font-bold bg-white sticky left-0 z-20 shadow-[1px_0_0_rgba(0,0,0,0.05)]' : 'text-slate-600'}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center">
              <Layers size={16} className="mr-2 text-blue-500" />
              <span className="text-[13px] font-bold text-slate-700">账号直播场次成交明细（按时间分布）</span>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
              <table className="min-w-full text-[11px] text-left border-collapse table-auto">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="px-4 py-3 font-bold whitespace-nowrap sticky left-0 z-40 bg-slate-400 text-white">时间</th>
                    <th className="px-4 py-3 font-bold whitespace-nowrap sticky left-[60px] z-40 bg-slate-300 text-slate-800">开播次数</th>
                    {snapshotHeaders.slice(1).map((h, i) => (
                      <React.Fragment key={i}>
                        <th className={`px-4 py-3 font-bold whitespace-nowrap sticky top-0 z-30 ${h.color === 'gray' ? 'bg-slate-400 text-white' : h.color === 'yellow' ? 'bg-[#FFF9C4] text-slate-800' : 'bg-white text-slate-800'}`}>
                          {h.label}
                        </th>
                        {h.hasMom && (
                          <th className={`px-4 py-3 font-bold whitespace-nowrap sticky top-0 z-30 ${h.color === 'gray' ? 'bg-slate-300 text-slate-700' : h.color === 'yellow' ? 'bg-[#FFF59D] text-slate-800' : 'bg-slate-50 text-slate-700'}`}>
                            {h.label} 环比
                          </th>
                        )}
                      </React.Fragment>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {moduleSessionDetailRows.map((row, i) => (
                    <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                      {row.map((cell, j) => {
                        let cellClass = `px-4 py-2.5 whitespace-nowrap border-r border-slate-50 last:border-0 text-slate-600`;
                        if (j === 0) {
                          cellClass = `px-4 py-2.5 whitespace-nowrap border-r border-slate-50 font-bold bg-white sticky left-0 z-20 shadow-[1px_0_0_rgba(0,0,0,0.05)]`;
                        } else if (j === 1) {
                          cellClass = `px-4 py-2.5 whitespace-nowrap border-r border-slate-50 font-bold bg-slate-50 sticky left-[60px] z-20 shadow-[1px_0_0_rgba(0,0,0,0.05)] text-center`;
                        }
                        return (
                          <td key={j} className={cellClass}>
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 趋势图移至下方 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700 flex items-center"><TrendingUp size={16} className="mr-2 text-blue-500"/>账号成交趋势</h4>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {['GMV', 'GSV'].map(m => (
                    <button key={m} onClick={() => setSalesMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${salesMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height="80%">
                <ComposedChart data={salesTrendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                  <YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '10px' }} />
                  {activeAccountsForCharts.map((acc, i) => (
                    <Bar key={`${acc}_b`} yAxisId="left" dataKey={`${acc}_val`} name={`${acc} ${salesMetric}`} fill={COLORS[i % COLORS.length]} barSize={20} radius={[2, 2, 0, 0]} />
                  ))}
                  {activeAccountsForCharts.map((acc, i) => (
                    <Line key={`${acc}_l`} yAxisId="right" type="monotone" dataKey={`${acc}_rate`} name={`${acc} 退款率`} stroke={COLORS[i % COLORS.length]} strokeWidth={2} dot={{ r: 3 }} />
                  ))}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
              <div className="flex justify-between items-center mb-6 flex-wrap gap-2">
                <h4 className="text-[13px] font-bold text-slate-700 flex items-center"><Zap size={16} className="mr-2 text-amber-500"/>账号流量趋势</h4>
                <div className="flex gap-2">
                  <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                    {['曝光人数', '点击人数'].map(m => (
                      <button key={m} onClick={() => setTrafficValMetric(m)} className={`px-2 py-1 text-[9px] font-bold rounded-md transition-all ${trafficValMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{m}</button>
                    ))}
                  </div>
                  <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                    {['进入率', '转化率'].map(m => (
                      <button key={m} onClick={() => setTrafficRateMetric(m)} className={`px-2 py-1 text-[9px] font-bold rounded-md transition-all ${trafficRateMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{m}</button>
                    ))}
                  </div>
                </div>
              </div>
              <ResponsiveContainer width="100%" height="80%">
                <ComposedChart data={trafficTrendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                  <YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '10px' }} />
                  {activeAccountsForCharts.map((acc, i) => (
                    <Bar key={`${acc}_v`} yAxisId="left" dataKey={`${acc}_val`} name={`${acc} ${trafficValMetric}`} fill={COLORS[i % COLORS.length]} barSize={20} />
                  ))}
                  {activeAccountsForCharts.map((acc, i) => (
                    <Line key={`${acc}_r`} yAxisId="right" type="monotone" dataKey={`${acc}_rate`} name={`${acc} 进入率`} stroke={COLORS[i % COLORS.length]} strokeWidth={2} />
                  ))}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700 flex items-center"><Users size={16} className="mr-2 text-indigo-500"/>留存情况趋势</h4>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {['最高在线人数', '平均在线人数'].map(m => (
                    <button key={m} onClick={() => setRetentionMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${retentionMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={retentionTrendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                  <Tooltip />
                  <Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '10px' }} />
                  {activeAccountsForCharts.map((acc, i) => (
                    <Line key={acc} type="monotone" dataKey={`${acc}_val`} name={`${acc} ${retentionMetric}`} stroke={COLORS[i % COLORS.length]} strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  ))}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700 flex items-center"><UserPlus size={16} className="mr-2 text-emerald-500"/>增粉情况趋势</h4>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
                  {['新增粉丝数', '转粉率'].map(m => (
                    <button key={m} onClick={() => setFollowerMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${followerMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={followerTrendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => followerMetric.includes('率') ? v + '%' : formatNumber(v)} />
                  <Tooltip />
                  <Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '10px' }} />
                  {activeAccountsForCharts.map((acc, i) => (
                    <Line key={acc} type="monotone" dataKey={`${acc}_val`} name={`${acc} ${followerMetric}`} stroke={COLORS[i % COLORS.length]} strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  ))}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </Section>

      <Section title="三、账号时段数据" icon={<Clock className="w-4 h-4 text-blue-600" />}>
        <div className="space-y-6">
          {/* 明细表移至上方 */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center">
                <BarChart3 size={16} className="mr-2 text-slate-500" />
                <span className="text-[13px] font-bold text-slate-700">直播账号时段数据明细表</span>
              </div>
              <div className="flex items-center space-x-2">
                <MultiSelect label="时段筛选" options={['全部', ...timeSlots]} selectedValues={selectedTimeSlots} onChange={setSelectedTimeSlots} />
              </div>
            </div>
            <div className="overflow-x-auto custom-scrollbar">
              <Table 
                headers={['时段', '直播时长(时段)', ...snapshotHeaders.slice(1).flatMap(h => h.hasMom ? [h.label, `${h.label} 环比`] : [h.label])]} 
                rows={timeSlotDetailRows} 
                pageSize={6} 
                stickyCount={1}
                columnWidths={[180, 100, ...snapshotHeaders.slice(1).flatMap(() => [120, 100])]}
              />
            </div>
          </div>

          {/* 趋势图移至下方 */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                <ArrowRightLeft size={16} className="mr-2 text-blue-500"/>直播账号时段数据趋势对比 (24小时分布 - 双轴线图)
              </h4>
            </div>
            
            <div className="space-y-4 mb-8 bg-slate-50/50 p-4 rounded-xl border border-slate-100 shadow-inner">
              <div className="flex items-center space-x-4">
                <span className="text-[11px] font-black text-blue-600 w-20 shrink-0">左轴指标:</span>
                <div className="flex bg-slate-200/50 p-0.5 rounded-lg border border-slate-200 flex-wrap gap-1">
                  {timeMetricOptions.map(m => (
                    <button key={`left-${m}`} onClick={() => setLeftTimeMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all whitespace-nowrap ${leftTimeMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-[11px] font-black text-indigo-600 w-20 shrink-0">右轴指标:</span>
                <div className="flex bg-slate-200/50 p-0.5 rounded-lg border border-slate-200 flex-wrap gap-1">
                  {timeMetricOptions.map(m => (
                    <button key={`right-${m}`} onClick={() => setRightTimeMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all whitespace-nowrap ${rightTimeMetric === m ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{m}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <ReLineChart data={timeSlotTrendData} margin={{ top: 10, right: 30, left: 20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} interval={1} stroke="#94a3b8" />
                  <YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} stroke="#3b82f6" tickFormatter={v => ['率', 'ROI'].some(k => leftTimeMetric.includes(k)) ? v + (leftTimeMetric.includes('率') ? '%' : '') : formatNumber(v)} />
                  <YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} stroke="#8b5cf6" tickFormatter={v => ['率', 'ROI'].some(k => rightTimeMetric.includes(k)) ? v + (rightTimeMetric.includes('率') ? '%' : '') : formatNumber(v)} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} formatter={(v: any, name: string) => {
                      const metric = name.includes(leftTimeMetric) ? leftTimeMetric : rightTimeMetric;
                      const suffix = metric.includes('率') ? '%' : '';
                      return [v + suffix, name];
                    }}
                  />
                  <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: '11px', fontWeight: 600, paddingBottom: '20px' }} />
                  <Line yAxisId="left" type="monotone" dataKey="leftCurrent" name={`左:${leftTimeMetric} (当前)`} stroke="#3b82f6" strokeWidth={3} dot={{ r: 3, fill: '#3b82f6' }} activeDot={{ r: 5 }} />
                  <Line yAxisId="left" type="monotone" dataKey="leftContrast" name={`左:${leftTimeMetric} (对照)`} stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 2 }} />
                  <Line yAxisId="right" type="monotone" dataKey="rightCurrent" name={`右:${rightTimeMetric} (当前)`} stroke="#8b5cf6" strokeWidth={3} dot={{ r: 3, fill: '#8b5cf6' }} activeDot={{ r: 5 }} />
                  <Line yAxisId="right" type="monotone" dataKey="rightContrast" name={`右:${rightTimeMetric} (对照)`} stroke="#8b5cf6" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 2 }} />
                </ReLineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </Section>

      <Section title="四、直播渠道流量" icon={<GitFork className="w-4 h-4 text-blue-600" />}>
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h5 className="text-[14px] font-bold text-slate-700 flex items-center"><Share2 className="mr-2 text-blue-500" size={18}/>渠道流量指标对比</h5>
              <div className="flex flex-wrap items-center gap-4">
                <Select label="柱状图指标切换" value={channelBarMetric} options={channelBarOptions} onChange={setChannelBarMetric} />
                <Select label="线图指标切换" value={channelLineMetric} options={channelLineOptions} onChange={setChannelLineMetric} />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px] flex flex-col">
                <h6 className="text-[13px] font-bold text-slate-700 mb-6 flex items-center"><Activity size={14} className="mr-2 text-blue-500" />各渠道当期流量对比 ({startDate} ~ {endDate})</h6>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={channelCompareData} margin={{ top: 10, right: 30, left: 10, bottom: 40 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} angle={-30} textAnchor="end" interval={0} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px', paddingBottom: '20px' }} /><Bar yAxisId="left" dataKey="val" name={channelBarMetric} fill="#3b82f6" barSize={16} radius={[2, 2, 0, 0]} /><Line yAxisId="right" type="monotone" dataKey="rate" name={channelLineMetric} stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} /></ComposedChart></ResponsiveContainer></div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px] flex flex-col">
                <h6 className="text-[13px] font-bold text-slate-700 mb-6 flex items-center"><History size={14} className="mr-2 text-slate-400" />各渠道对照期流量对比 ({contrastStartDate} ~ {contrastEndDate})</h6>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={channelContrastCompareData} margin={{ top: 10, right: 30, left: 10, bottom: 40 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} angle={-30} textAnchor="end" interval={0} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px', paddingBottom: '20px' }} /><Bar yAxisId="left" dataKey="val" name={channelBarMetric} fill="#94a3b8" barSize={16} radius={[2, 2, 0, 0]} /><Line yAxisId="right" type="monotone" dataKey="rate" name={channelLineMetric} stroke="#fbbf24" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 2 }} /></ComposedChart></ResponsiveContainer></div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h5 className="text-[14px] font-bold text-slate-700 flex items-center"><TrendingUp className="mr-2 text-emerald-500" size={18}/>渠道时间粒度趋势对比</h5>
              <div className="flex flex-wrap items-center gap-4">
                <Select label="渠道" value={trendChannelFilter} options={trafficChannels} onChange={setTrendChannelFilter} />
                <Select label="柱状图指标切换" value={channelBarMetric} options={channelBarOptions} onChange={setChannelBarMetric} />
                <Select label="线图指标切换" value={channelLineMetric} options={channelLineOptions} onChange={setChannelLineMetric} />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col"><h6 className="text-[13px] font-bold text-slate-700 mb-6">当期渠道趋势走势 ({granularity})</h6><div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={channelTrendSeriesData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px' }} /><Bar yAxisId="left" dataKey="val" name={channelBarMetric} fill="#10b981" barSize={24} radius={[2, 2, 0, 0]} /><Line yAxisId="right" type="monotone" dataKey="rate" name={channelLineMetric} stroke="#3b82f6" strokeWidth={3} dot={{ r: 4 }} /></ComposedChart></ResponsiveContainer></div></div><div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col"><h6 className="text-[13px] font-bold text-slate-700 mb-6">对照期渠道趋势走势 ({granularity})</h6><div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={channelContrastTrendSeriesData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px' }} /><Bar yAxisId="left" dataKey="val" name={channelBarMetric} fill="#94a3b8" barSize={24} radius={[2, 2, 0, 0]} fillOpacity={0.6} /><Line yAxisId="right" type="monotone" dataKey="rate" name={channelLineMetric} stroke="#475569" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} /></ComposedChart></ResponsiveContainer></div></div></div>
          </div>
          
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h5 className="text-[14px] font-bold text-slate-700 flex items-center"><Share2 className="mr-2 text-indigo-500" size={18}/>渠道场次流量指标对比</h5>
              <div className="flex flex-wrap items-center gap-4">
                <Select label="柱状图指标切换" value={sessionCompBarMetric} options={sessionBarTrendOptions} onChange={setSessionCompBarMetric} />
                <Select label="线图指标切换" value={sessionCompLineMetric} options={sessionLineTrendOptions} onChange={setSessionCompLineMetric} />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px] flex flex-col">
                <h6 className="text-[13px] font-bold text-slate-700 mb-6 flex items-center"><Activity size={14} className="mr-2 text-indigo-500" />各渠道当期场次流量对比</h6>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={channelSessionCompareData} margin={{ top: 10, right: 30, left: 10, bottom: 40 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} angle={-30} textAnchor="end" interval={0} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px', paddingBottom: '20px' }} /><Bar yAxisId="left" dataKey="val" name={sessionCompBarMetric} fill="#06b6d4" barSize={16} radius={[2, 2, 0, 0]} /><Line yAxisId="right" type="monotone" dataKey="rate" name={sessionCompLineMetric} stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} /></ComposedChart></ResponsiveContainer></div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px] flex flex-col">
                <h6 className="text-[13px] font-bold text-slate-700 mb-6 flex items-center"><History size={14} className="mr-2 text-slate-400" />各渠道对照期场次流量对比</h6>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={channelContrastSessionCompareData} margin={{ top: 10, right: 30, left: 10, bottom: 40 }}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} angle={-30} textAnchor="end" interval={0} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px', paddingBottom: '20px' }} /><Bar yAxisId="left" dataKey="val" name={sessionCompBarMetric} fill="#94a3b8" barSize={16} radius={[2, 2, 0, 0]} /><Line yAxisId="right" type="monotone" dataKey="rate" name={sessionCompLineMetric} stroke="#fb7185" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 2 }} /></ComposedChart></ResponsiveContainer></div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h5 className="text-[14px] font-bold text-slate-700 flex items-center"><MousePointer2 className="mr-2 text-indigo-500" size={18}/>渠道场次趋势对比</h5>
              <div className="flex flex-wrap items-center gap-4">
                <Select label="渠道" value={sessionTrendChannelFilter} options={trafficChannels} onChange={setSessionTrendChannelFilter} />
                <Select label="柱状图指标切换" value={sessionBarMetric} options={sessionBarTrendOptions} onChange={setSessionBarMetric} />
                <Select label="线图指标切换" value={sessionLineMetric} options={sessionLineTrendOptions} onChange={setSessionLineMetric} />
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col"><h6 className="text-[13px] font-bold text-slate-700 mb-6">当期场次渠道趋势走势 ({granularity})</h6><div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={channelSessionTrendData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px' }} /><Bar yAxisId="left" dataKey="val" name={sessionBarMetric} fill="#8b5cf6" barSize={24} radius={[2, 2, 0, 0]} /><Line yAxisId="right" type="monotone" dataKey="rate" name={sessionLineMetric} stroke="#ef4444" strokeWidth={3} dot={{ r: 4 }} /></ComposedChart></ResponsiveContainer></div></div><div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col"><h6 className="text-[13px] font-bold text-slate-700 mb-6">对照期场次渠道趋势走势 ({granularity})</h6><div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={channelContrastSessionTrendData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px' }} /><Bar yAxisId="left" dataKey="val" name={sessionBarMetric} fill="#94a3b8" barSize={24} radius={[2, 2, 0, 0]} fillOpacity={0.6} /><Line yAxisId="right" type="monotone" dataKey="rate" name={sessionLineMetric} stroke="#64748b" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} /></ComposedChart></ResponsiveContainer></div></div></div>
          </div>
        </div>
      </Section>

      <Section title="五、场次快照数据" icon={<TableIcon className="w-4 h-4 text-blue-600" />}>
        <div className="space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden"><div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between"><span className="text-[13px] font-bold text-slate-700">场次数据</span></div><Table headers={sessionTableHeaders} rows={sessionDataRows} pageSize={10} stickyCount={2} columnWidths={[100, 100, 120, 120, 140, 140, 110, 140, 110, 100, 100, 140, 150, 140, 110, 110, 100, 100, 110, 110, 100, 110, 130, 150, 140, 110, 130, 130, 140, 140, 130, 130, 110, 110]} /></div>
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span className="text-[13px] font-bold text-slate-700">场次时段数据</span>
              <div className="flex items-center space-x-2">
                <MultiSelect 
                  label="时段筛选" 
                  options={sessionTimeSlotOptions} 
                  selectedValues={selectedSessionTimeSlots} 
                  onChange={setSelectedSessionTimeSlots} 
                />
              </div>
            </div>
            <Table headers={['时间', '排班场次', '时段', ...sessionTableHeaders.slice(2)]} rows={sessionTimeDataRows} pageSize={10} stickyCount={3} columnWidths={[100, 100, 180, 120, 120, 140, 140, 110, 140, 110, 100, 100, 140, 150, 140, 110, 110, 100, 100, 110, 110, 100, 110, 130, 150, 140, 110, 130, 130, 140, 140, 130, 130, 110, 110]} />
          </div>
        </div>
      </Section>

      <Section title="六、主播场控直播快照数据" icon={<Activity className="w-4 h-4 text-blue-600" />}>
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <Table headers={anchorSnapshotHeaders} rows={anchorSnapshotRows} pageSize={6} stickyCount={2} columnWidths={[100, 100, 120, 120, 140, 140, 110, 140, 110, 100, 100, 140, 150, 140, 110, 110, 100, 100, 110, 110, 100, 110, 130, 150, 140, 110, 130, 130, 140, 140, 130, 130, 110, 110]} />
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-50 pb-6">
              <div className="flex items-center space-x-2">
                <Layers className="w-5 h-5 text-blue-600" />
                <h4 className="text-[15px] font-bold text-slate-800">主播直播表现力趋势分析</h4>
              </div>
              <Select label="分析指标" value={perfMetric} options={perfMetricOptions} onChange={setPerfMetric} />
            </div>
            <div className="flex justify-end gap-6 items-center flex-wrap">
              <MultiSelect label="对比主播" options={['全部', ...allAnchors]} selectedValues={selectedPerfAnchors} onChange={setSelectedPerfAnchors} />
              <MultiSelect label="对比场次" options={['全部', ...allSessions]} selectedValues={selectedPerfSessions} onChange={setSelectedPerfSessions} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 h-[420px] flex flex-col">
                <div className="mb-6"><h5 className="text-[13px] font-bold text-slate-700">选定主播不同场次表现对比</h5></div>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <ReLineChart data={perfDataBySession}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => perfMetric.includes('率') ? v + '%' : formatNumber(v)} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} formatter={(v: any) => [perfMetric.includes('率') ? v + '%' : formatNumber(v), perfMetric]} />
                      <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: '10px', paddingBottom: '20px' }} />
                      {activePerfAnchors.map((anchor, idx) => (
                        <Line key={anchor} type="monotone" dataKey={anchor} stroke={COLORS[idx % COLORS.length]} strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                      ))}
                    </ReLineChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-slate-50/50 p-6 rounded-xl border border-slate-100 h-[420px] flex flex-col">
                <div className="mb-6"><h5 className="text-[13px] font-bold text-slate-700">不同主播选定场次表现对比 (堆积图)</h5></div>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={perfDataByAnchor}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                      <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => perfMetric.includes('率') ? v + '%' : formatNumber(v)} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }} formatter={(v: any) => [perfMetric.includes('率') ? v + '%' : formatNumber(v), perfMetric]} />
                      <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ fontSize: '10px', paddingBottom: '20px' }} />
                      {activePerfSessions.map((session, idx) => (
                        <Bar key={session} dataKey={session} stackId="a" fill={COLORS[idx % COLORS.length]} barSize={32} />
                      ))}
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="七、主播场控业绩">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100 flex items-center space-x-8">
            <Select label="岗位" value={filter.position} options={positionOptions} onChange={v => setFilter({...filter, position: v})} />
          </div>
          <Table headers={['时间', '岗位', '名字', '抖音号', '抖音号ID', '排班场次', '直播时长', '时均GMV', '直播GMV(快照)', '直播GSV(快照)', '直播消耗(快照)', 'GSV ROI(快照)', '直播整体GSV目标', '个人快照GSV贡献率(快照)', '项目直播实际GSV', '最终个人实际GSV', '最终个人GSV完成率', '最终个人GSV ROI']} rows={[['2026-01-10', '主播', '林悦', 'HZ_LinYue', '10293847', '晚场', '4h 20m', '42,500', '185,200', '152,400', '32,400', '4.70', '500,000', '30.4%', '480,000', '145,920', '95.7%', '4.50'], ['2026-01-10', '场控', '张晓', 'HZ_ZXiao', '22837461', '晚场', '6h 00m', '-', '185,200', '152,400', '32,400', '4.70', '500,000', '-', '480,000', '-', '-', '-'], ['2026-01-11', '主播', '陈思', 'HZ_ChenSi', '99283741', '早场', '3h 35m', '38,200', '143,250', '121,400', '25,600', '4.74', '400,000', '30.3%', '385,000', '116,655', '96.1%', '4.56']]} pageSize={8} stickyCount={6} columnWidths={[110, 70, 80, 120, 100, 100]} />
        </div>
      </Section>

      <Section title="八、千川看板" icon={<Activity className="w-5 h-5 text-blue-600" />}>
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="flex items-center justify-between bg-slate-50 p-2 rounded-lg border border-slate-100">
              <div className="flex items-center">
                <TableIcon className="mr-2 text-blue-500" size={18}/>
                <h4 className="text-[15px] font-black text-slate-800">卡片总览</h4>
              </div>
              <div className="flex bg-slate-200/50 p-0.5 rounded-lg border border-slate-200">
                {['总体统计', '推直播', '推商品'].map(tab => (
                  <button 
                    key={tab} 
                    onClick={() => setActiveQcTab(tab)}
                    className={`px-6 py-1.5 text-[11px] font-bold rounded-md transition-all ${activeQcTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mt-4">
              {activeQcTab === '总体统计' && (
                <div className="grid grid-cols-4 gap-4 animate-in fade-in duration-300">
                  {qcCardOverviewData.overall.map((m, i) => <MetricCard key={i} {...m} />)}
                </div>
              )}
              {activeQcTab === '推直播' && (
                <div className="grid grid-cols-4 gap-4 animate-in fade-in duration-300">
                  {qcCardOverviewData.live.map((m, i) => <MetricCard key={i} {...m} />)}
                </div>
              )}
              {activeQcTab === '推商品' && (
                <div className="grid grid-cols-4 gap-4 animate-in fade-in duration-300">
                  {qcCardOverviewData.product.map((m, i) => <MetricCard key={i} {...m} />)}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8 border-t border-slate-100 pt-8">
            <h4 className="text-[15px] font-black text-blue-600 flex items-center"><Video className="mr-2" size={18}/>推直播</h4>
            
            {/* 新增移动：将统计表和素材表现移动至筛选器上方 */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center">
                  <BarChart3 size={16} className="mr-2 text-blue-500" />
                  <span className="text-[13px] font-bold text-slate-700">直投和素材当期/对照期汇总值统计表</span>
                </div>
                <Table headers={['时段', '素材类型', '整体成交金额', '整体消耗', '净成交金额', '整体成交订单数', '整体成交订单成本', '整体千次展现费用', '基础消耗', '追投调控消耗', '追投调控成交金额', '整体展示次数', '整体点击次数', '消耗占比', '成交占比', '净成交ROI', '整体支付ROI', '追投调控支付ROI', '整体点击率', '整体转化率']} rows={qcMaterialSummaryRows} pageSize={10} stickyCount={2} columnWidths={[100, 100, 110, 100, 110, 110, 120, 120, 100, 100, 120, 110, 110, 80, 80, 80, 80, 120, 80, 80]} />
              </div>

              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col min-h-[520px]">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <h5 className="text-[14px] font-bold text-slate-700 flex items-center"><PieChart className="mr-2 text-indigo-500" size={18}/>分素材表现</h5>
                  <Select label="素材维度筛选器" value={materialDimFilter} options={materialDimOptions} onChange={setMaterialDimFilter} />
                </div>
                <Table headers={materialPerfHeaders} rows={materialPerfRows} pageSize={10} stickyCount={1} columnWidths={[200, 100, 110, 100, 110, 100, 100, 110, 100, 120, 120, 120, 110, 110, 120, 110, 120, 120, 100, 100]} />
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col min-h-[520px]">
                <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 font-bold text-[13px] text-slate-700 flex items-center"><PlayCircle className="mr-2 text-blue-500" size={16} />素材表现明细表</div>
                <Table headers={materialDetailHeaders} rows={materialDetailRows} pageSize={10} stickyCount={2} columnWidths={[100, 100, 110, 110, 90, 110, 90, 110, 110, 110, 110, 110, 110, 110, 120, 110, 90, 90, 90, 90]} />
              </div>
            </div>

            {/* 原有的筛选器和趋势图保留在下方 */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center mt-8">
              <div className="flex items-center space-x-4">
                <span className="text-[13px] font-bold text-slate-700">日期趋势指标切换:</span>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 overflow-x-auto no-scrollbar max-w-[800px]">
                  {qcLiveTrendOptions.map(m => (<button key={m} onClick={() => setQcLiveTrendMetric(m)} className={`px-4 py-1.5 text-[11px] font-bold rounded-md transition-all whitespace-nowrap ${qcLiveTrendMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{m}</button>))}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col">
                <h5 className="text-[13px] font-bold text-slate-700 flex items-center mb-6"><TrendingUp size={16} className="mr-2 text-blue-500" />直播账号指标当期趋势 ({qcLiveTrendMetric})</h5>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ReLineChart data={qcLiveTrendData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} /><YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><Tooltip /><Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />{activeAccountsForCharts.map((acc, i) => (<Line key={acc} type="monotone" dataKey={acc} stroke={COLORS[i % COLORS.length]} strokeWidth={2} dot={{ r: 3 }} />))}</ReLineChart></ResponsiveContainer></div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col">
                <h5 className="text-[13px] font-bold text-slate-700 flex items-center mb-6"><History size={16} className="mr-2 text-slate-400" />直播账号指标对照期趋势 ({qcLiveTrendMetric})</h5>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ReLineChart data={qcContrastTrendData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} /><YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><Tooltip /><Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />{activeAccountsForCharts.map((acc, i) => (<Line key={acc} type="monotone" dataKey={acc} stroke={COLORS[i % COLORS.length]} strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />))}</ReLineChart></ResponsiveContainer></div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center mt-6">
              <div className="flex items-center space-x-4">
                <span className="text-[13px] font-bold text-slate-700">24h走势指标切换:</span>
                <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200 overflow-x-auto no-scrollbar max-w-[800px]">
                  {qcLiveTrendOptions.map(m => (<button key={m} onClick={() => setQc24hMetric(m)} className={`px-4 py-1.5 text-[11px] font-bold rounded-md transition-all whitespace-nowrap ${qc24hMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{m}</button>))}
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col">
                <h5 className="text-[13px] font-bold text-slate-700 flex items-center mb-6"><Clock size={16} className="mr-2 text-blue-500" />直播账号指标当期时段趋势对比 (24h) - {qc24hMetric}</h5>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ReLineChart data={qc24hData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} interval={2} /><YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => qc24hMetric.includes('ROI') || qc24hMetric.includes('率') ? v + '%' : formatNumber(v)} /><Tooltip /><Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />{activeAccountsForCharts.map((acc, i) => (<Line key={acc} type="monotone" dataKey={acc} stroke={COLORS[i % COLORS.length]} strokeWidth={2.5} dot={{ r: 3 }} />))}</ReLineChart></ResponsiveContainer></div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[400px] flex flex-col">
                <h5 className="text-[13px] font-bold text-slate-700 flex items-center mb-6"><History size={16} className="mr-2 text-slate-400" />直播账号指标对照期时段趋势对比 (24h) - {qc24hMetric}</h5>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ReLineChart data={qcContrast24hData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} interval={2} /><YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => qc24hMetric.includes('ROI') || qc24hMetric.includes('率') ? v + '%' : formatNumber(v)} /><Tooltip /><Legend iconType="circle" wrapperStyle={{ fontSize: '11px' }} />{activeAccountsForCharts.map((acc, i) => (<Line key={acc} type="monotone" dataKey={acc} stroke={COLORS[i % COLORS.length]} strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />))}</ReLineChart></ResponsiveContainer></div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-4 mt-8">
              <div className="flex flex-wrap items-center gap-6">
                <Select label="柱状图指标切换" value={qcBarMetric} options={qcBarMetricOptions} onChange={setQcBarMetric} />
                <Select label="线图指标切换" value={qcLineMetric} options={qcLineMetricOptions} onChange={setQcLineMetric} />
                <MultiSelect label="素材类型" options={qcMaterialTypeOptions} selectedValues={qcMaterialTypes} onChange={setQcMaterialTypes} />
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-2">
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[450px] flex flex-col">
                <h5 className="text-[13px] font-bold text-slate-700 flex items-center mb-6"><BarChart4 size={16} className="mr-2 text-emerald-500" />直投和素材当期趋势对比</h5>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={qcMaterialCurrentData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + (qcLineMetric.includes('ROI') ? '' : '%')} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px' }} />{qcMaterialTypes.map((type, idx) => (<Bar key={`${type}_bar`} yAxisId="left" dataKey={`${type}_bar`} name={`${type}-${qcBarMetric}`} fill={COLORS[idx % COLORS.length]} barSize={20} radius={[2, 2, 0, 0]} />))}{qcMaterialTypes.map((type, idx) => (<Line key={`${type}_line`} yAxisId="right" type="monotone" dataKey={`${type}_line`} name={`${type}-${qcLineMetric}`} stroke={COLORS[(idx + 2) % COLORS.length]} strokeWidth={3} dot={{ r: 4 }} />))}</ComposedChart></ResponsiveContainer></div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[450px] flex flex-col">
                <h5 className="text-[13px] font-bold text-slate-700 flex items-center mb-6"><History size={16} className="mr-2 text-slate-400" />直投和素材对照期趋势对比</h5>
                <div className="flex-1 min-h-0"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={qcMaterialContrastData}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} /><YAxis yAxisId="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} /><YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + (qcLineMetric.includes('ROI') ? '' : '%')} /><Tooltip /><Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px' }} />{qcMaterialTypes.map((type, idx) => (<Bar key={`${type}_bar`} yAxisId="left" dataKey={`${type}_bar`} name={`${type}-${qcBarMetric}`} fill={COLORS[idx % COLORS.length]} barSize={20} radius={[2, 2, 0, 0]} fillOpacity={0.6} />))}{qcMaterialTypes.map((type, idx) => (<Line key={`${type}_line`} yAxisId="right" type="monotone" dataKey={`${type}_line`} name={`${type}-${qcLineMetric}`} stroke={COLORS[(idx + 2) % COLORS.length]} strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />))}</ComposedChart></ResponsiveContainer></div>
              </div>
            </div>
          </div>

          <div className="space-y-8 border-t border-slate-100 pt-8"><h4 className="text-[15px] font-black text-emerald-600 flex items-center"><ShoppingBag className="mr-2" size={18}/>推商品</h4><div className="space-y-8"><div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col"><div className="px-5 py-3 bg-slate-50 border-b border-slate-200 font-bold text-[13px] text-slate-700 flex items-center"><PieChart size={16} className="mr-2 text-emerald-500" />品类分析明细表</div><Table headers={promoteCommonHeaders} rows={categoryAnalysisRows} pageSize={10} stickyCount={1} columnWidths={[100, 110, 110, 100, 120, 140, 130, 110, 110, 110, 90, 120, 110, 90, 90, 110, 110, 100]} /></div><div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col"><div className="px-5 py-3 bg-slate-50 border-b border-slate-200 font-bold text-[13px] text-slate-700 flex items-center"><Users size={16} className="mr-2 text-blue-500" />推商品账号表现</div><Table headers={['抖音账号', ...promoteCommonHeaders.slice(1)]} rows={accountPromoteRows} pageSize={10} stickyCount={1} columnWidths={[160, 110, 110, 100, 120, 140, 130, 110, 110, 110, 90, 120, 110, 90, 90, 110, 110, 100]} /></div></div></div>
          <div className="space-y-6 border-t border-slate-100 pt-8"><h4 className="text-[15px] font-black text-slate-800 flex items-center"><Target className="mr-2" size={18}/>推标准</h4><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"><MetricCard label="整体消耗" value={425800} yoy="↑ 12.5%" mom="↑ 5.2%" labelColorClass="text-slate-800 font-black" /><MetricCard label="整体成交金额" value={1458000} yoy="↑ 15.8%" mom="↑ 7.1%" labelColorClass="text-slate-800 font-black" /></div></div>
        </div>
      </Section>
    </div>
  );
};

export default SelfBroadcast;