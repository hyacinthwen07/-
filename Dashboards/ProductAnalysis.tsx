
import React, { useState, useMemo } from 'react';
import { MetricCard, FilterBar, Select, Table, Section, SegmentedControl, formatNumber, MultiSelect, SearchableMultiSelect } from '../components/SharedUI';
import { DistributionChart, TrendChart, COLORS, StackedBarChart } from '../components/Charts';
import { BRANDS, BRAND_STORES } from '../constants';
import { 
  ShoppingBag, Layers, ShoppingCart, UserCheck, TrendingUp, Activity, Filter, 
  ShieldAlert, Zap, LineChart, PieChart, BarChart4, BarChart3, List, Link as LinkIcon,
  GitFork
} from 'lucide-react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart } from 'recharts';

const ProductAnalysis: React.FC = () => {
  // 修改默认值：粒度为“月”，时间范围为2026-01-01至2026-01-27
  const [granularity, setGranularity] = useState('月');
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-01-27');
  
  // 修改默认值：对比时间范围为2025-12-01至2025-12-31
  const [contrastStartDate, setContrastStartDate] = useState('2025-12-01');
  const [contrastEndDate, setContrastEndDate] = useState('2025-12-31');

  // 全局多选筛选器状态
  const [filter, setFilter] = useState({ 
    brand: '红之', 
    store: '全部店铺',
    categories: ['全部'],
    subCategories: ['全部'],
    products: ['全部'],
    links: ['全部'], // 商品链接状态
    channels: ['全部'], // 渠道状态
    mode: '全部',
    carrier: ['全部'] // 修改为数组以支持多选
  });

  // 局部切换指标状态
  const [catSalesMetric, setCatSalesMetric] = useState('GMV');
  const [catNewOldMetric, setCatNewOldMetric] = useState('GMV');
  const [prodSalesMetric, setProdSalesMetric] = useState('GMV');
  const [prodNewOldMetric, setProdNewOldMetric] = useState('GMV');
  
  // 商品链接分析局部指标
  const [linkSalesMetric, setLinkSalesMetric] = useState('GMV');
  const [linkNewOldMetric, setLinkNewOldMetric] = useState('GMV');

  // 局部Tab切换
  const [activeCategoryTab, setActiveCategoryTab] = useState<'成交分析' | '退款分析' | '流量分析'>('成交分析');
  const [activeMetric, setActiveMetric] = useState('成交金额');

  const storeOptions = useMemo(() => ['全部店铺', ...(BRAND_STORES[filter.brand] || [])], [filter.brand]);
  const categoryOptions = ['全部', '洁面', '卸妆', '面霜', '精华液', '面膜', '洁面乳', '卸妆油'];
  const subCategoryOptions = ['全部', '眼霜', '面霜', '精华液', '面膜', '洁面乳', '卸妆油'];
  const productOptions = ['全部', '法老眼霜', '刺山柑面膜', '抢镜面膜', '植萃卸妆油', '小蛮腰洁面'];
  const channelOptions = ['全部', '合作', '商品卡', '短视频', '自播', '自营挂车', '达人挂车'];
  const carrierOptions = ['全部', '直播', '商品卡', '短视频', '自营挂车', '达播挂车', '合作'];
  
  const linkOptions = [
    '全部', 
    '3705489880936219154', 
    '3705489880936219155', 
    '3705489880936219156', 
    '3705489880936219157',
    '3705489880936219158',
    '3705489880936219159',
    '3705489880936219160',
    '3705489880936219161',
    '3705489880936219162',
    '3705489880936219163',
    '3705489880936219164'
  ];

  const handleMultiChange = (key: string, values: string[]) => {
    setFilter(prev => ({ ...prev, [key]: values }));
  };

  /**
   * 日期格式化逻辑
   */
  const formatDateLabel = (date: Date, grad: string) => {
    const y = date.getFullYear();
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const d = date.getDate().toString().padStart(2, '0');
    switch (grad) {
      case '日': return `${y}-${m}-${d}`;
      case '周': {
        const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
        const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
        const weekNum = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
        return `${y} 第${weekNum.toString().padStart(2, '0')}周`;
      }
      case '月': return `${y}${m}`;
      case '季': return `${y} Q${Math.floor(date.getMonth() / 3) + 1}`;
      case '半年': return date.getMonth() < 6 ? `${y} 上半年` : `${y} 下半年`;
      case '年': return `${y}`;
      default: return `${y}-${m}-${d}`;
    }
  };

  /**
   * 根据时间粒度和范围生成的真实日期列表
   */
  const dateList = useMemo(() => {
    const dates: string[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || start > end) return [];
    
    let current = new Date(start);
    let safety = 0;
    while (current <= end && safety < 200) {
      safety++;
      const label = formatDateLabel(current, granularity);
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

  const transactionMetrics = [
    { label: '成交金额', value: 8472500, mom: '↑ 12.5%' },
    { label: '成交订单数', value: 25412, mom: '↑ 8.4%' },
    { label: '成交人数', value: 21540, mom: '↑ 7.2%' },
    { label: '成交件数', value: 31254, mom: '↑ 9.1%' },
    { label: '成交客单价', value: 334, mom: '↑ 2.1%' },
    { label: '访问UV价值', value: 39.3, mom: '↑ 5.2%' },
    { label: '实际佣金支出', value: 845000, mom: '↑ 8.4%' },
  ];

  const refundMetrics = [
    { label: '退款金额(支付时间)', value: 1245000, mom: '↘ 5.2%' },
    { label: '退款订单数(支付时间)', value: 4215, mom: '↑ 2.1%' },
    { label: '退款率(支付时间)', value: '14.7%', mom: '↘ 1.2%' },
    { label: '发货前退款率(支付时间)', value: '8.4%', mom: '↘ 0.5%' },
    { label: '发货后退款率(支付时间)', value: '6.3%', mom: '↘ 0.7%' },
    { label: '1小时退款金额', value: 124000, mom: '↘ 15.2%' },
    { label: '1小时退款率', value: '1.46%', mom: '↘ 2.1%' },
  ];

  const trafficMetrics = [
    { label: '商品曝光人数', value: 4521000, mom: '↑ 5.4%' },
    { label: '商品点击人数', value: 352400, mom: '↑ 6.2%' },
    { label: '商品曝光次数', value: 1254000, mom: '↑ 4.1%' },
    { label: '商品点击次数', value: 85400, mom: '↑ 8.4%' },
    { label: '曝光点击率（人数）', value: '7.79%', mom: '↑ 0.5%' },
    { label: '点击支付率（人数）', value: '12.45%', mom: '↑ 1.1%' },
    { label: '曝光支付率（人数）', value: '0.97%', mom: '↑ 0.1%' },
  ];

  // 模拟数据维度
  const cats = ['眼霜', '面霜', '精华液', '面膜', '洁面乳', '卸妆油'];
  const prods = ['法老眼霜', '刺山柑面膜', '抢镜面膜', '植萃卸妆油'];
  const linkIds = ['3705489880936219154', '3705489880936219155', '3705489880936219156'];

  // 根据全局筛选器【品类】过滤的品类列表，用于控制【品类分析】板块的所有数据
  const filteredCats = useMemo(() => {
    // 这里的 filter.subCategories 对应 UI 上的 "品类" 筛选器
    if (filter.subCategories.includes('全部')) return cats;
    return filter.subCategories.filter(c => c !== '全部');
  }, [filter.subCategories]);

  const activeChannels = useMemo(() => {
    if (filter.channels.includes('全部')) return channelOptions.filter(c => c !== '全部');
    return filter.channels;
  }, [filter.channels]);

  // 商品链接分渠道趋势数据模拟
  const linkChannelTrendDataFlat = useMemo(() => {
    const activeLinks = filter.links.includes('全部') ? linkIds : filter.links.filter(l => l !== '全部');
    const flatData: any[] = [];
    
    dateList.forEach(date => {
      activeLinks.forEach(linkId => {
        const row: any = { 
          period: date, 
          linkName: linkId.length > 8 ? linkId.slice(-4) : linkId,
          fullId: linkId
        };
        activeChannels.forEach(ch => {
          row[ch] = Math.floor(Math.random() * 40000 + 10000);
        });
        flatData.push(row);
      });
    });
    return flatData;
  }, [dateList, filter.links, linkIds, activeChannels]);

  // 品类分析专用表头（包含占比）
  const categoryDetailHeaders = [
    '品类', 'GMV', 'GMV占比', 'GSV', 'GSV占比', '成交订单数', '成交人数', '成交件数', '成交客单价',
    '退款金额(支付时间)', '退款订单数(支付时间)', '退款率(支付时间)', '发货前退款率(支付时间)', '发货后退款率(支付时间)', '1小时退款金额', '1小时退款率',
    '商品曝光人数', '商品点击人数', '商品曝光次数', '商品点击次数', '曝光点击率(人数)', '点击支付率(人数)', '曝光支付率(人数)', '访问UV价值',
    '新客-用户成交额', '新客曝光数', '新客点击数', '新客-曝光点击率', '新客-点击转化率',
    '老客-用户成交额', '老客曝光数', '老客点击数', '老客-曝光点击率', '老客-点击转化率'
  ];

  // 产品明细表头 (包含占比列)
  const productDetailHeaders = [
    '品类/产品', 'GMV', 'GMV占比', 'GSV', 'GSV占比', '成交订单数', '成交人数', '成交件数', '成交客单价',
    '退款金额(支付时间)', '退款订单数(支付时间)', '退款率(支付时间)', '发货前退款率(支付时间)', '发货后退款率(支付时间)', '1小时退款金额', '1小时退款率',
    '商品曝光人数', '商品点击人数', '商品曝光次数', '商品点击次数', '曝光点击率(人数)', '点击支付率(人数)', '曝光支付率(人数)', '访问UV价值',
    '新客-用户成交额', '新客曝光数', '新客点击数', '新客-曝光点击率', '新客-点击转化率',
    '老客-用户成交额', '老客曝光数', '老客点击数', '老客-曝光点击率', '老客-点击转化率'
  ];

  // 商品链接明细表头 (包含占比列)
  const linkDetailHeadersWithRatios = [
    '商品ID', '产品', 'GMV', 'GMV占比', 'GSV', 'GSV占比', '成交订单数', '成交人数', '成交件数', '成交客单价',
    '退款金额(支付时间)', '退款订单数(支付时间)', '退款率(支付时间)', '发货后退款率(支付时间)', '1小时退款金额', '1小时退款率',
    '商品曝光人数', '商品点击人数', '商品曝光次数', '商品点击次数', '曝光点击率(人数)', '点击支付率(人数)', '曝光支付率(人数)', '访问UV价值',
    '新客-用户成交额', '新客曝光数', '新客点击数', '新客-曝光点击率', '新客-点击转化率',
    '老客-用户成交额', '老客曝光数', '老客点击数', '老客-曝光点击率', '老客-点击转化率'
  ];

  /**
   * 品类全链路明细表数据
   */
  const categoryRowsWithTotal = useMemo(() => {
    const rawData = filteredCats.map(cat => {
      const gmvNum = Math.random() * 1000000 + 500000;
      const gsvNum = gmvNum * 0.82;
      const orders = Math.floor(Math.random() * 5000 + 2000);
      const customers = Math.floor(Math.random() * 4000 + 1500);
      const units = Math.floor(Math.random() * 6000 + 3000);
      const refund = gmvNum * 0.15;
      const imp = Math.random() * 1000000 + 500000;
      const click = imp * 0.08;
      const newGmv = gmvNum * 0.65;
      const oldGmv = gmvNum * 0.35;

      return { cat, gmvNum, gsvNum, orders, customers, units, refund, imp, click, newGmv, oldGmv };
    });

    const totalGmv = rawData.reduce((sum, d) => sum + d.gmvNum, 0);
    const totalGsv = rawData.reduce((sum, d) => sum + d.gsvNum, 0);
    const totalOrders = rawData.reduce((sum, d) => sum + d.orders, 0);
    const totalCustomers = rawData.reduce((sum, d) => sum + d.customers, 0);
    const totalUnits = rawData.reduce((sum, d) => sum + d.units, 0);
    const totalRefund = rawData.reduce((sum, d) => sum + d.refund, 0);
    const totalImp = rawData.reduce((sum, d) => sum + d.imp, 0);
    const totalClick = rawData.reduce((sum, d) => sum + d.click, 0);
    const totalNewGmv = rawData.reduce((sum, d) => sum + d.newGmv, 0);
    const totalOldGmv = rawData.reduce((sum, d) => sum + d.oldGmv, 0);

    const formattedRows = rawData.map(d => [
      d.cat,
      formatNumber(d.gmvNum),
      <span className="text-blue-600 font-bold">{(d.gmvNum / (totalGmv || 1) * 100).toFixed(2)}%</span>,
      formatNumber(d.gsvNum),
      <span className="text-emerald-600 font-bold">{(d.gsvNum / (totalGsv || 1) * 100).toFixed(2)}%</span>,
      formatNumber(d.orders), formatNumber(d.customers), formatNumber(d.units), (d.gmvNum / (d.customers || 1)).toFixed(2),
      formatNumber(d.refund), formatNumber(Math.floor(d.orders * 0.15)), '15.00%', '8.50%', '6.50%', formatNumber(d.gmvNum * 0.02), '2.00%',
      formatNumber(d.imp), formatNumber(d.click), formatNumber(d.imp * 4), formatNumber(d.click * 4), '8.00%', '12.50%', '1.00%', '32.50',
      formatNumber(d.newGmv), formatNumber(d.imp * 0.6), formatNumber(d.click * 0.6), '8.00%', '12.00%',
      formatNumber(d.oldGmv), formatNumber(d.imp * 0.4), formatNumber(d.click * 0.4), '8.00%', '13.00%'
    ]);

    const totalRow = [
      <span className="text-blue-700 font-black">总计</span>,
      formatNumber(totalGmv), '100.00%', formatNumber(totalGsv), '100.00%',
      formatNumber(totalOrders), formatNumber(totalCustomers), formatNumber(totalUnits), (totalGmv / (totalCustomers || 1)).toFixed(2),
      formatNumber(totalRefund), formatNumber(Math.floor(totalOrders * 0.15)), '15.00%', '8.50%', '6.50%', formatNumber(totalGmv * 0.02), '2.00%',
      formatNumber(totalImp), formatNumber(totalClick), formatNumber(totalImp * 4), formatNumber(totalClick * 4), '8.00%', '12.50%', '1.00%', '32.50',
      formatNumber(totalNewGmv), formatNumber(totalImp * 0.6), formatNumber(totalClick * 0.6), '8.00%', '12.00%',
      formatNumber(totalOldGmv), formatNumber(totalImp * 0.4), formatNumber(totalClick * 0.4), '8.00%', '13.00%'
    ];

    return [...formattedRows, totalRow];
  }, [filteredCats]);

  /**
   * 产品全链路明细表数据 (包含占比、总计行、GMV降序)
   */
  const productRowsWithTotalAndRatios = useMemo(() => {
    const items = prods.concat(['其他产品A', '其他产品B']);
    const rawData = items.map(item => {
      const gmvNum = Math.random() * 1000000 + 500000;
      const gsvNum = gmvNum * 0.82;
      const orders = Math.floor(Math.random() * 5000 + 2000);
      const customers = Math.floor(Math.random() * 4000 + 1500);
      const units = Math.floor(Math.random() * 6000 + 3000);
      const refund = gmvNum * 0.15;
      const imp = Math.random() * 1000000 + 500000;
      const click = imp * 0.08;
      const newGmv = gmvNum * 0.65;
      const oldGmv = gmvNum * 0.35;
      return { item, gmvNum, gsvNum, orders, customers, units, refund, imp, click, newGmv, oldGmv };
    });

    // 按GMV降序排序
    const sortedData = [...rawData].sort((a, b) => b.gmvNum - a.gmvNum);

    const totalGmv = sortedData.reduce((sum, d) => sum + d.gmvNum, 0);
    const totalGsv = sortedData.reduce((sum, d) => sum + d.gsvNum, 0);
    const totalOrders = sortedData.reduce((sum, d) => sum + d.orders, 0);
    const totalCustomers = sortedData.reduce((sum, d) => sum + d.customers, 0);
    const totalUnits = sortedData.reduce((sum, d) => sum + d.units, 0);
    const totalRefund = sortedData.reduce((sum, d) => sum + d.refund, 0);
    const totalImp = sortedData.reduce((sum, d) => sum + d.imp, 0);
    const totalClick = sortedData.reduce((sum, d) => sum + d.click, 0);
    const totalNewGmv = sortedData.reduce((sum, d) => sum + d.newGmv, 0);
    const totalOldGmv = sortedData.reduce((sum, d) => sum + d.oldGmv, 0);

    const formattedRows = sortedData.map(d => [
      d.item,
      formatNumber(d.gmvNum),
      <span className="text-blue-600 font-bold">{(d.gmvNum / (totalGmv || 1) * 100).toFixed(2)}%</span>,
      formatNumber(d.gsvNum),
      <span className="text-emerald-600 font-bold">{(d.gsvNum / (totalGsv || 1) * 100).toFixed(2)}%</span>,
      formatNumber(d.orders), formatNumber(d.customers), formatNumber(d.units), (d.gmvNum / (d.customers || 1)).toFixed(2),
      formatNumber(d.refund), formatNumber(Math.floor(d.orders * 0.15)), '15.00%', '8.50%', '6.50%', formatNumber(d.gmvNum * 0.02), '2.00%',
      formatNumber(d.imp), formatNumber(d.click), formatNumber(d.imp * 4), formatNumber(d.click * 4), '8.00%', '12.50%', '1.00%', '32.50',
      formatNumber(d.newGmv), formatNumber(d.imp * 0.6), formatNumber(d.click * 0.6), '8.00%', '12.00%',
      formatNumber(d.oldGmv), formatNumber(d.imp * 0.4), formatNumber(d.click * 0.4), '8.00%', '13.00%'
    ]);

    const totalRow = [
      <span className="text-blue-700 font-black">总计</span>,
      formatNumber(totalGmv), '100.00%', formatNumber(totalGsv), '100.00%',
      formatNumber(totalOrders), formatNumber(totalCustomers), formatNumber(totalUnits), (totalGmv / (totalCustomers || 1)).toFixed(2),
      formatNumber(totalRefund), formatNumber(Math.floor(totalOrders * 0.15)), '15.00%', '8.50%', '6.50%', formatNumber(totalGmv * 0.02), '2.00%',
      formatNumber(totalImp), formatNumber(totalClick), formatNumber(totalImp * 4), formatNumber(totalClick * 4), '8.00%', '12.50%', '1.00%', '32.50',
      formatNumber(totalNewGmv), formatNumber(totalImp * 0.6), formatNumber(totalClick * 0.6), '8.00%', '12.00%',
      formatNumber(totalOldGmv), formatNumber(totalImp * 0.4), formatNumber(totalClick * 0.4), '8.00%', '13.00%'
    ];

    // 总计行放在第一行
    return [totalRow, ...formattedRows];
  }, [prods]);

  /**
   * 商品链接全链路明细表数据 (包含占比、总计行、GMV降序)
   */
  const linkRowsWithTotalAndRatios = useMemo(() => {
    const items = linkIds.concat(['3705489880936219158', '3705489880936219159', '3705489880936219160', '3705489880936219161', '3705489880936219162']);
    const rawData = items.map((id, idx) => {
      const gmvNum = Math.random() * 800000 + 200000;
      const gsvNum = gmvNum * 0.83;
      const orders = Math.floor(gmvNum / 150);
      const customers = Math.floor(orders * 0.9);
      const units = Math.floor(orders * 1.2);
      const refund = gmvNum * 0.14;
      const imp = Math.random() * 1000000 + 200000;
      const click = imp * 0.07;
      const newGmv = gmvNum * 0.68;
      const oldGmv = gmvNum * 0.32;
      const prodNames = ['法老眼霜', '刺山柑面膜', '抢镜面膜', '植萃卸妆油', '小蛮腰洁面'];
      return { id, product: prodNames[idx % 5], gmvNum, gsvNum, orders, customers, units, refund, imp, click, newGmv, oldGmv };
    });

    // 按GMV降序排序
    const sortedData = [...rawData].sort((a, b) => b.gmvNum - a.gmvNum);

    const totalGmv = sortedData.reduce((sum, d) => sum + d.gmvNum, 0);
    const totalGsv = sortedData.reduce((sum, d) => sum + d.gsvNum, 0);
    const totalOrders = sortedData.reduce((sum, d) => sum + d.orders, 0);
    const totalCustomers = sortedData.reduce((sum, d) => sum + d.customers, 0);
    const totalUnits = sortedData.reduce((sum, d) => sum + d.units, 0);
    const totalRefund = sortedData.reduce((sum, d) => sum + d.refund, 0);
    const totalImp = sortedData.reduce((sum, d) => sum + d.imp, 0);
    const totalClick = sortedData.reduce((sum, d) => sum + d.click, 0);
    const totalNewGmv = sortedData.reduce((sum, d) => sum + d.newGmv, 0);
    const totalOldGmv = sortedData.reduce((sum, d) => sum + d.oldGmv, 0);

    const formattedRows = sortedData.map(d => [
      d.id, d.product,
      formatNumber(d.gmvNum),
      <span className="text-blue-600 font-bold">{(d.gmvNum / (totalGmv || 1) * 100).toFixed(2)}%</span>,
      formatNumber(d.gsvNum),
      <span className="text-emerald-600 font-bold">{(d.gsvNum / (totalGsv || 1) * 100).toFixed(2)}%</span>,
      formatNumber(d.orders), formatNumber(d.customers), formatNumber(d.units), (d.gmvNum / (d.customers || 1)).toFixed(2),
      formatNumber(d.refund), formatNumber(Math.floor(d.orders * 0.14)), '14.00%', '6.00%', formatNumber(d.gmvNum * 0.015), '1.50%',
      formatNumber(d.imp), formatNumber(d.click), formatNumber(d.imp * 3), formatNumber(d.click * 3), '7.00%', '11.50%', '1.05%', '31.20',
      formatNumber(d.newGmv), formatNumber(d.imp * 0.65), formatNumber(d.click * 0.65), '7.50%', '10.50%',
      formatNumber(d.oldGmv), formatNumber(d.imp * 0.35), formatNumber(d.click * 0.35), '6.50%', '12.50%'
    ]);

    const totalRow = [
      <span className="text-blue-700 font-black">总计</span>, '-',
      formatNumber(totalGmv), '100.00%', formatNumber(totalGsv), '100.00%',
      formatNumber(totalOrders), formatNumber(totalCustomers), formatNumber(totalUnits), (totalGmv / (totalCustomers || 1)).toFixed(2),
      formatNumber(totalRefund), formatNumber(Math.floor(totalOrders * 0.14)), '14.00%', '6.00%', formatNumber(totalGmv * 0.015), '1.50%',
      formatNumber(totalImp), formatNumber(totalClick), formatNumber(totalImp * 3), formatNumber(totalClick * 3), '7.00%', '11.50%', '1.05%', '31.20',
      formatNumber(totalNewGmv), formatNumber(totalImp * 0.65), formatNumber(totalClick * 0.65), '7.50%', '10.50%',
      formatNumber(totalOldGmv), formatNumber(totalImp * 0.35), formatNumber(totalClick * 0.35), '6.50%', '12.50%'
    ];

    // 总计行放在第一行
    return [totalRow, ...formattedRows];
  }, [linkIds]);

  const generateTrendData = (items: string[], metricName: string) => {
    const isRate = metricName.includes('率') || metricName.includes('ROI') || metricName.includes('占比');
    return dateList.map(date => {
      const row: any = { name: date };
      items.forEach(item => { 
        row[item] = isRate 
          ? parseFloat((Math.random() * 8 + 10).toFixed(2)) 
          : Math.floor(Math.random() * 500000 + 100000); 
      });
      return row;
    });
  };

  // 品类流量趋势数据
  const categoryTrafficTrendData = useMemo(() => {
    return dateList.map(date => {
      const row: any = { name: date };
      filteredCats.forEach(cat => {
        row[`${cat}_曝光人数`] = Math.floor(Math.random() * 50000 + 50000);
        row[`${cat}_点击率`] = parseFloat((Math.random() * 5 + 3).toFixed(2));
      });
      return row;
    });
  }, [dateList, filteredCats]);

  return (
    <div className="space-y-6 pb-12">
      <FilterBar>
        <SegmentedControl label="时间粒度" options={['日', '周', '月', '季', '半年', '年']} value={granularity} onChange={setGranularity} />
        <div className="flex flex-col space-y-2">
           <div className="flex items-center space-x-2">
            <label className="text-[11px] font-bold text-slate-400">时间范围</label>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg px-2 h-7">
                <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="text-[11px] font-bold text-slate-700 w-28 outline-none bg-transparent" />
                <span className="mx-1 text-slate-300">-</span>
                <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="text-[11px] font-bold text-slate-700 w-28 outline-none bg-transparent" />
            </div>
           </div>
           <div className="flex items-center space-x-2">
            <label className="text-[11px] font-bold text-slate-400">对比时间</label>
            <div className="flex items-center bg-white border border-slate-200 rounded-lg px-2 h-7">
                <input type="date" value={contrastStartDate} onChange={e => setContrastStartDate(e.target.value)} className="text-[11px] font-bold text-slate-700 w-28 outline-none bg-transparent" />
                <span className="mx-1 text-slate-300">-</span>
                <input type="date" value={contrastEndDate} onChange={e => setContrastEndDate(e.target.value)} className="text-[11px] font-bold text-slate-700 w-28 outline-none bg-transparent" />
            </div>
           </div>
        </div>
        <Select label="品牌" value={filter.brand} options={BRANDS} onChange={v => handleMultiChange('brand', [v])} />
        <MultiSelect label="渠道" options={channelOptions} selectedValues={filter.channels} onChange={v => handleMultiChange('channels', v)} />
        <MultiSelect label="类目" options={categoryOptions} selectedValues={filter.categories} onChange={v => handleMultiChange('categories', v)} />
        <MultiSelect label="品类" options={subCategoryOptions} selectedValues={filter.subCategories} onChange={v => handleMultiChange('subCategories', v)} />
        <MultiSelect label="产品" options={productOptions} selectedValues={filter.products} onChange={v => handleMultiChange('products', v)} />
        <SearchableMultiSelect 
          label="商品链接" 
          options={linkOptions} 
          selectedValues={filter.links} 
          onChange={v => handleMultiChange('links', v)} 
          placeholder="输入链接号进行模糊查找..."
        />
      </FilterBar>

      <Section title="趋势变化图" icon={<LineChart className="w-4 h-4 text-blue-500" />}>
        <div className="space-y-6">
          <div className="flex items-center space-x-4">
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-inner">
               {['成交分析', '退款分析', '流量分析'].map((cat) => (
                 <button key={cat} onClick={() => { setActiveCategoryTab(cat as any); setActiveMetric(cat === '成交分析' ? '成交金额' : cat === '退款分析' ? '退款金额(支付时间)' : '商品曝光人数'); }} className={`px-6 py-1.5 text-[12px] font-bold rounded-lg transition-all ${activeCategoryTab === cat ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}>{cat}</button>
               ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {transactionMetrics.map((m, i) => {
               const items = activeCategoryTab === '成交分析' ? transactionMetrics : activeCategoryTab === '退款分析' ? refundMetrics : trafficMetrics;
               const metric = items[i] || items[0];
               return (
                <div key={i} onClick={() => setActiveMetric(metric.label)} className={`cursor-pointer transition-all ${activeMetric === metric.label ? 'ring-2 ring-blue-500 ring-offset-2 rounded-xl' : ''}`}>
                  <MetricCard {...metric} labelColorClass={activeMetric === metric.label ? 'text-blue-600 font-bold' : ''} />
                </div>
               );
            })}
          </div>
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[380px]">
            <h3 className="text-sm font-bold text-slate-700 mb-6 flex items-center"><Activity className="w-4 h-4 mr-2 text-blue-500" />{activeMetric} 趋势走势</h3>
            <TrendChart data={generateTrendData([activeMetric], activeMetric)} keys={[activeMetric]} />
          </div>
        </div>
      </Section>

      <Section title="品类分析" icon={<Layers className="w-4 h-4 text-indigo-500" />}>
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
              <span className="text-[13px] font-bold text-slate-700">品类全链路明细表分析</span>
            </div>
            <Table 
              headers={categoryDetailHeaders} 
              rows={categoryRowsWithTotal} 
              pageSize={11} 
              stickyCount={1}
              columnWidths={[100, 110, 90, 110, 90, 100, 100, 100, 100, 110, 100, 90, 100, 100, 110, 90, 100, 100, 110, 100, 80, 80, 80, 80, 110, 100, 100, 80, 80, 110, 100, 100, 80, 80]}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700">品类成交趋势</h4>
                <div className="flex bg-slate-50 p-0.5 rounded-lg border border-slate-100">
                  {['GMV', 'GSV'].map(m => (
                    <button key={m} onClick={() => setCatSalesMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${catSalesMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <StackedBarChart data={generateTrendData(filteredCats, catSalesMetric)} keys={filteredCats} />
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700">品类退款率趋势</h4>
              </div>
              <div className="h-[320px]">
                <TrendChart 
                  data={generateTrendData(filteredCats, '退款率')} 
                  keys={filteredCats} 
                  showLabels={true}
                  valueType="rate"
                />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
              <h4 className="text-[13px] font-bold text-slate-700 mb-6">品类流量趋势分析</h4>
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={categoryTrafficTrendData} margin={{ top: 20, right: 30, left: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis yAxisId="left" orientation="left" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                  <YAxis yAxisId="right" orientation="right" fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => v + '%'} />
                  <Tooltip formatter={(value: any, name: any) => [name.includes('率') ? value + '%' : formatNumber(value), name]} />
                  <Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px', fontWeight: 600 }} />
                  {filteredCats.map((cat, idx) => (
                    <Bar 
                      key={`${cat}_imp`}
                      yAxisId="left" 
                      dataKey={`${cat}_曝光人数`} 
                      name={`${cat} 曝光人数`}
                      fill={COLORS[idx % COLORS.length]} 
                      barSize={12} 
                    />
                  ))}
                  {filteredCats.map((cat, idx) => (
                    <Line 
                      key={`${cat}_rate`}
                      yAxisId="right" 
                      type="monotone" 
                      dataKey={`${cat}_点击率`} 
                      name={`${cat} 点击率`}
                      stroke={COLORS[idx % COLORS.length]} 
                      strokeWidth={2} 
                      dot={{ r: 3 }} 
                    />
                  ))}
                </ComposedChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[420px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700">品类新老客趋势</h4>
                <div className="flex bg-slate-50 p-0.5 rounded-lg border border-slate-100">
                  {['GMV', '曝光数', '点击数'].map(m => (
                    <button key={m} onClick={() => setCatNewOldMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${catNewOldMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredCats.map(c => ({ name: c, '新客': Math.random() * 500000, '老客': Math.random() * 300000 }))}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                  <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                  <Tooltip />
                  <Legend verticalAlign="top" align="right" />
                  <Bar dataKey="新客" stackId="a" fill="#3b82f6" barSize={32} />
                  <Bar dataKey="老客" stackId="a" fill="#94a3b8" barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </Section>

      <Section title="产品分析" icon={<BarChart4 className="w-4 h-4 text-emerald-500" />}>
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <span className="text-[13px] font-bold text-slate-700">产品全链路指标明细 (按GMV降序)</span>
            </div>
            <Table 
              headers={productDetailHeaders} 
              rows={productRowsWithTotalAndRatios} 
              pageSize={5} 
              stickyCount={1}
              columnWidths={[140, 110, 90, 110, 90, 100, 100, 100, 100, 110, 100, 90, 100, 100, 110, 90, 100, 100, 110, 100, 80, 80, 80, 80, 110, 100, 100, 80, 80, 110, 100, 100, 80, 80]}
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[480px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700">产品成交趋势</h4>
                <div className="flex bg-slate-50 p-0.5 rounded-lg border border-slate-100">
                  {['GMV', 'GSV'].map(m => (
                    <button key={m} onClick={() => setProdSalesMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${prodSalesMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <div className="h-[380px]">
                <StackedBarChart data={generateTrendData(prods, prodSalesMetric)} keys={prods} />
              </div>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[480px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700">产品退款率趋势</h4>
              </div>
              <div className="h-[380px]">
                <TrendChart 
                  data={generateTrendData(prods, '退款率')} 
                  keys={prods} 
                  showLabels={true}
                  valueType="rate"
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section title="商品链接分析" icon={<LinkIcon className="w-4 h-4 text-blue-600" />}>
        <div className="space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <span className="text-[13px] font-bold text-slate-700">商品链接全链路销售明细 (按GMV降序)</span>
                <MultiSelect 
                  label="载体" 
                  options={carrierOptions} 
                  selectedValues={filter.carrier} 
                  onChange={v => handleMultiChange('carrier', v)} 
                />
              </div>
              <span className="text-[10px] text-slate-400 italic">* 分页展示最近 5 条链接数据</span>
            </div>
            <Table 
              headers={linkDetailHeadersWithRatios} 
              rows={linkRowsWithTotalAndRatios} 
              pageSize={5} 
              stickyCount={2}
              columnWidths={[160, 110, 110, 90, 110, 90, 100, 100, 100, 100, 110, 100, 90, 100, 110, 90, 100, 100, 110, 100, 80, 80, 80, 80, 110, 100, 100, 80, 80, 110, 100, 100, 80, 80]}
            />
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm w-full">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                <BarChart3 className="w-4 h-4 mr-2 text-blue-500" />
                商品链接成交趋势对比
              </h4>
              <div className="flex bg-slate-50 p-0.5 rounded-lg border border-slate-100">
                {['GMV', 'GSV'].map(m => (
                  <button key={m} onClick={() => setLinkSalesMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${linkSalesMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-[280px]">
                <div className="text-[11px] text-slate-500 mb-2 font-bold px-3 py-1 bg-blue-50/50 rounded-lg border border-blue-100/50 inline-block">当前周期 ({startDate} 至 {endDate})</div>
                <StackedBarChart data={generateTrendData(linkIds, linkSalesMetric)} keys={linkIds} />
              </div>
              <div className="h-[280px]">
                <div className="text-[11px] text-slate-500 mb-2 font-bold px-3 py-1 bg-slate-100 rounded-lg border border-slate-200/50 inline-block">对比周期 ({contrastStartDate} 至 {contrastEndDate})</div>
                <StackedBarChart data={generateTrendData(linkIds, linkSalesMetric)} keys={linkIds} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[480px]">
              <h4 className="text-[13px] font-bold text-slate-700 mb-4 flex items-center">
                <ShieldAlert className="w-4 h-4 mr-2 text-rose-500" />
                商品链接退款率趋势
              </h4>
              <div className="h-[380px]">
                <TrendChart data={generateTrendData(linkIds, '退款率')} keys={filter.links.includes('全部') ? linkIds : filter.links.filter(l => l !== '全部')} />
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[480px]">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-[13px] font-bold text-slate-700 flex items-center">
                  <UserCheck className="w-4 h-4 mr-2 text-emerald-500" />
                  商品链接新老客成交构成
                </h4>
                <div className="flex bg-slate-50 p-0.5 rounded-lg border border-slate-100">
                  {['GMV', '曝光数', '点击数'].map(m => (
                    <button key={m} onClick={() => setLinkNewOldMetric(m)} className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${linkNewOldMetric === m ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{m}</button>
                  ))}
                </div>
              </div>
              <div className="h-[360px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={linkIds.map(id => ({ name: id.slice(-4), '新客': Math.random() * 500000, '老客': Math.random() * 300000 }))}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" fontSize={10} axisLine={false} tickLine={false} />
                    <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                    <Tooltip />
                    <Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: '11px' }} />
                    <Bar dataKey="新客" stackId="a" fill="#3b82f6" barSize={32} />
                    <Bar dataKey="老客" stackId="a" fill="#94a3b8" barSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-[520px]">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-[14px] font-bold text-slate-700 flex items-center">
                <GitFork className="w-4 h-4 mr-2 text-indigo-500" />
                商品链接分渠道成交趋势 (分组堆积图)
              </h4>
              <div className="text-[10px] text-slate-400 font-medium bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                按时间周期分组，展示每个链接在各渠道的堆积成交额
              </div>
            </div>
            <div className="h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={linkChannelTrendDataFlat} margin={{ top: 20, right: 30, left: 10, bottom: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="linkName" 
                    fontSize={10} 
                    axisLine={false} 
                    tickLine={false} 
                    interval={0}
                  />
                  <XAxis 
                    xAxisId="period" 
                    dataKey="period" 
                    orientation="bottom" 
                    axisLine={false} 
                    tickLine={false} 
                    interval={0} 
                    allowDuplicatedCategory={false} 
                    padding={{ left: 20, right: 20 }}
                    fontSize={11}
                    fontWeight="bold"
                    tick={{ fill: '#64748b' }}
                  />
                  <YAxis fontSize={10} axisLine={false} tickLine={false} tickFormatter={v => formatNumber(v)} />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    formatter={(v: any, name: string) => [formatNumber(v), name]}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    align="center" 
                    height={40} 
                    iconType="circle" 
                    wrapperStyle={{ fontSize: '10px', paddingTop: '20px' }} 
                  />
                  {activeChannels.map((ch, idx) => (
                    <Bar 
                      key={ch} 
                      dataKey={ch} 
                      stackId="a" 
                      fill={COLORS[idx % COLORS.length]} 
                      barSize={24}
                      name={ch}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ProductAnalysis;
