import React, { useMemo, useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, ComposedChart, AreaChart, Area, FunnelChart as ReFunnelChart, Funnel, LabelList
} from 'recharts';
import { formatNumber } from './SharedUI';

export const COLORS = ['#3b82f6', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#10b981'];

interface BaseProps {
  data: any[];
  title?: string;
}

const customTooltipFormatter = (value: any, name: any) => [
  typeof value === 'number' ? (name.includes('率') || name.includes('ROI') || name.includes('占比') ? value.toFixed(2) + '%' : formatNumber(value)) : value, 
  name
];

/**
 * 趋势图增强版 Tooltip
 */
const TrendTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const numericItems = payload.filter((entry: any) => 
      !entry.name.includes('率') && !entry.name.includes('ROI') && !entry.name.includes('占比') && !entry.name.includes('达成率')
    );
    
    const total = numericItems.reduce((acc: number, entry: any) => acc + (Number(entry.value) || 0), 0);
    const hasMultipleNumeric = numericItems.length > 1;

    return (
      <div className="bg-white p-3 border border-slate-200 shadow-xl rounded-lg min-w-[200px]">
        <p className="text-[12px] font-bold text-slate-800 mb-2 border-b border-slate-100 pb-1">{label}</p>
        <div className="space-y-2">
          {payload.map((entry: any, index: number) => {
            const val = Number(entry.value) || 0;
            const isRate = entry.name.includes('率') || entry.name.includes('ROI') || entry.name.includes('占比');
            const displayVal = isRate ? val.toFixed(2) + '%' : formatNumber(val);
            const showPercent = !isRate && hasMultipleNumeric && total > 0;
            const percent = showPercent ? ((val / total) * 100).toFixed(1) : null;

            return (
              <div key={index} className="flex flex-col space-y-0.5">
                <div className="flex items-center justify-between space-x-4 text-[11px]">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
                    <span className="text-slate-500 font-medium whitespace-nowrap">{entry.name}</span>
                  </div>
                  <div className="flex items-center space-x-1.5">
                    <span className="font-bold text-slate-800">{displayVal}</span>
                    {percent && (
                      <span className="text-blue-600 font-bold bg-blue-50 px-1 rounded text-[10px]">({percent}%)</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {hasMultipleNumeric && total > 0 && (
          <div className="mt-2 pt-1.5 border-t border-slate-100 flex justify-between text-[11px] font-bold">
            <span className="text-slate-900">数值总计</span>
            <span className="text-slate-900">{formatNumber(total)}</span>
          </div>
        )}
      </div>
    );
  }
  return null;
};

// 堆积柱状图专用 Tooltip
const StackedTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((acc: number, entry: any) => acc + (Number(entry.value) || 0), 0);
    return (
      <div className="bg-white p-3 border border-slate-200 shadow-xl rounded-lg min-w-[180px]">
        <p className="text-[12px] font-bold text-slate-800 mb-2 border-b border-slate-100 pb-1">{label}</p>
        <div className="space-y-1.5">
          {payload.map((entry: any, index: number) => {
            const val = Number(entry.value) || 0;
            const percent = total > 0 ? ((val / total) * 100).toFixed(1) : '0.0';
            return (
              <div key={index} className="flex items-center justify-between space-x-4 text-[11px]">
                <div className="flex items-center">
                  <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
                  <span className="text-slate-500 font-medium">{entry.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-bold text-slate-800">{formatNumber(val)}</span>
                  <span className="text-blue-600 font-bold bg-blue-50 px-1 rounded">({percent}%)</span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-2 pt-1.5 border-t border-slate-100 flex justify-between text-[11px] font-bold">
          <span className="text-slate-900">总计</span>
          <span className="text-slate-900">{formatNumber(total)}</span>
        </div>
      </div>
    );
  }
  return null;
};

/**
 * 格式化标签数值
 */
const labelFormatter = (v: any) => {
  if (typeof v !== 'number') return v;
  return formatNumber(v);
};

export const SimpleBarChart: React.FC<BaseProps & { dataKey: string, color?: string, onBarClick?: (data: any) => void }> = ({ data, dataKey, title, color = "#3b82f6", onBarClick }) => {
  const [hiddenKeys, setHiddenKeys] = useState<string[]>([]);
  
  const handleLegendClick = (e: any) => {
    const key = e.dataKey;
    setHiddenKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const renderLegendText = (value: string, entry: any) => {
    const isHidden = hiddenKeys.includes(entry.dataKey);
    return <span style={{ opacity: isHidden ? 0.4 : 1, transition: 'opacity 0.2s' }}>{value}</span>;
  };

  return (
    <div className="w-full h-full min-h-[300px]">
      {title && <h3 className="text-sm font-bold text-slate-700 mb-6">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ bottom: 10, left: 10, right: 10, top: 25 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} stroke="#64748b" />
          <YAxis fontSize={12} tickLine={false} axisLine={false} stroke="#64748b" tickFormatter={(v) => formatNumber(v)} />
          <Tooltip cursor={{fill: '#f8fafc'}} formatter={customTooltipFormatter} />
          <Legend onClick={handleLegendClick} verticalAlign="top" height={36} wrapperStyle={{ cursor: 'pointer' }} formatter={renderLegendText} />
          <Bar 
            hide={hiddenKeys.includes(dataKey)} 
            dataKey={dataKey} 
            fill={color} 
            radius={[4, 4, 0, 0]} 
            name={title || dataKey}
            onClick={(data) => onBarClick?.(data)}
            style={{ cursor: onBarClick ? 'pointer' : 'default' }}
          >
            <LabelList dataKey={dataKey} position="top" fontSize={9} formatter={labelFormatter} fill="#64748b" offset={8} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const HorizontalBarChart: React.FC<BaseProps & { dataKey: string, color?: string, onBarClick?: (data: any) => void }> = ({ data, dataKey, title, color = "#3b82f6", onBarClick }) => {
  const [hiddenKeys, setHiddenKeys] = useState<string[]>([]);
  
  const handleLegendClick = (e: any) => {
    const key = e.dataKey;
    setHiddenKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const renderLegendText = (value: string, entry: any) => {
    const isHidden = hiddenKeys.includes(entry.dataKey);
    return <span style={{ opacity: isHidden ? 0.4 : 1, transition: 'opacity 0.2s' }}>{value}</span>;
  };

  return (
    <div className="w-full h-full min-h-[400px]">
      {title && <h4 className="text-[13px] font-bold text-slate-700 mb-6 flex items-center px-2">{title}</h4>}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
          layout="vertical" 
          data={data} 
          margin={{ top: 5, right: 60, left: 40, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
          <XAxis type="number" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => formatNumber(v)} stroke="#94a3b8" />
          <YAxis 
            dataKey="name" 
            type="category" 
            fontSize={11} 
            tickLine={false} 
            axisLine={false} 
            stroke="#64748b" 
            width={80}
          />
          <Tooltip cursor={{fill: '#f8fafc'}} formatter={customTooltipFormatter} />
          <Legend onClick={handleLegendClick} verticalAlign="top" height={36} wrapperStyle={{ cursor: 'pointer' }} formatter={renderLegendText} />
          <Bar 
            hide={hiddenKeys.includes(dataKey)} 
            dataKey={dataKey} 
            fill={color} 
            radius={[0, 4, 4, 0]} 
            barSize={16} 
            name={dataKey}
            onClick={(data) => onBarClick?.(data)}
            style={{ cursor: onBarClick ? 'pointer' : 'default' }}
          >
            <LabelList dataKey={dataKey} position="right" fontSize={9} formatter={labelFormatter} fill="#64748b" offset={8} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const TrendChart: React.FC<BaseProps & { 
  keys: string[], 
  barKeys?: string[], 
  showLabels?: boolean,
  valueType?: 'number' | 'rate',
  stackBars?: boolean,
  onLineClick?: (key: string) => void
}> = ({ data, keys, title, barKeys = [], showLabels = true, valueType = 'number', stackBars = true, onLineClick }) => {
  const [hiddenKeys, setHiddenKeys] = useState<string[]>([]);
  
  const handleLegendClick = (e: any) => {
    const key = e.dataKey;
    setHiddenKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const renderLegendText = (value: string, entry: any) => {
    const isHidden = hiddenKeys.includes(entry.dataKey);
    return <span style={{ opacity: isHidden ? 0.4 : 1, transition: 'opacity 0.2s' }}>{value}</span>;
  };

  const rightAxisKeys = ['ROI', '率', '占比'];
  const isKeyRate = (key: string) => valueType === 'rate' || rightAxisKeys.some(rk => key.includes(rk));
  const secondaryKeys = keys.filter(isKeyRate);
  const hasSecondary = secondaryKeys.length > 0;

  return (
    <div className="w-full h-full min-h-[300px]">
      {title && <h3 className="text-sm font-bold text-slate-700 mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={data} margin={{ top: 25, right: hasSecondary ? 40 : 20, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} stroke="#94a3b8" />
          <YAxis 
            yAxisId="left" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
            stroke="#94a3b8" 
            tickFormatter={(v) => formatNumber(v)} 
          />
          {hasSecondary && (
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false} 
              stroke="#94a3b8" 
              tickFormatter={(v) => v + '%'}
            />
          )}
          <Tooltip content={<TrendTooltip />} />
          <Legend 
            onClick={handleLegendClick}
            verticalAlign="top" 
            align="center" 
            height={36} 
            iconType="circle" 
            formatter={renderLegendText}
            wrapperStyle={{ fontSize: '11px', fontWeight: 600, cursor: 'pointer' }} 
          />
          {keys.map((key, index) => {
            const isSecondary = secondaryKeys.includes(key);
            const isBar = barKeys.includes(key);
            const color = COLORS[index % COLORS.length];
            const isHidden = hiddenKeys.includes(key);

            if (isBar) {
              return (
                <Bar
                  key={key}
                  hide={isHidden}
                  yAxisId={isSecondary ? "right" : "left"}
                  dataKey={key}
                  fill={color}
                  barSize={16}
                  stackId={stackBars ? "a" : undefined}
                  name={key}
                  onClick={() => onLineClick?.(key)}
                  style={{ cursor: onLineClick ? 'pointer' : 'default' }}
                >
                  {showLabels && (
                    <LabelList 
                      dataKey={key} 
                      position="top" 
                      fontSize={9} 
                      formatter={(v: any) => isKeyRate(key) ? v + '%' : formatNumber(v)}
                      style={{ fill: color, fontWeight: 'bold' }}
                    />
                  )}
                </Bar>
              );
            }

            return (
              <Line 
                key={key} 
                hide={isHidden}
                yAxisId={isSecondary ? "right" : "left"}
                type="monotone" 
                dataKey={key} 
                name={key} 
                stroke={color} 
                strokeWidth={2} 
                dot={{ r: 3 }} 
                activeDot={{ r: 5 }} 
                onClick={() => onLineClick?.(key)}
                style={{ cursor: onLineClick ? 'pointer' : 'default' }}
              >
                {showLabels && (
                  <LabelList 
                    dataKey={key} 
                    position="top" 
                    fontSize={9} 
                    formatter={(v: any) => isKeyRate(key) ? v + '%' : formatNumber(v)}
                    style={{ fill: color, fontWeight: 'bold', textShadow: '0 0 2px white' }}
                    offset={10}
                  />
                )}
              </Line>
            );
          })}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export const StackedBarChart: React.FC<BaseProps & { keys: string[] }> = ({ data, keys, title }) => {
  const [hiddenKeys, setHiddenKeys] = useState<string[]>([]);
  
  const handleLegendClick = (e: any) => {
    const key = e.dataKey;
    setHiddenKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const renderLegendText = (value: string, entry: any) => {
    const isHidden = hiddenKeys.includes(entry.dataKey);
    return <span style={{ opacity: isHidden ? 0.4 : 1, transition: 'opacity 0.2s' }}>{value}</span>;
  };

  return (
    <div className="w-full h-full min-h-[300px]">
      {title && <h3 className="text-sm font-bold text-slate-700 mb-6">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 10, bottom: 10, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} stroke="#94a3b8" />
          <YAxis fontSize={11} tickLine={false} axisLine={false} stroke="#94a3b8" tickFormatter={(v) => formatNumber(v)} />
          <Tooltip cursor={{fill: '#f8fafc'}} content={<StackedTooltip />} />
          <Legend 
            onClick={handleLegendClick}
            verticalAlign="top" 
            align="right" 
            height={36} 
            iconType="circle" 
            formatter={renderLegendText}
            wrapperStyle={{ fontSize: '11px', fontWeight: 600, cursor: 'pointer' }} 
          />
          {keys.map((key, index) => (
            <Bar 
              key={key} 
              hide={hiddenKeys.includes(key)}
              dataKey={key} 
              name={key} 
              stackId="a" 
              fill={COLORS[index % COLORS.length]} 
              radius={index === keys.length - 1 ? [2, 2, 0, 0] : 0}
            >
              <LabelList dataKey={key} position="center" fontSize={8} formatter={labelFormatter} fill="#fff" style={{ fontWeight: 'bold' }} />
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const StackedAreaChart: React.FC<BaseProps & { keys: string[] }> = ({ data, keys, title }) => {
  const [hiddenKeys, setHiddenKeys] = useState<string[]>([]);
  
  const handleLegendClick = (e: any) => {
    const key = e.dataKey;
    setHiddenKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
  };

  const renderLegendText = (value: string, entry: any) => {
    const isHidden = hiddenKeys.includes(entry.dataKey);
    return <span style={{ opacity: isHidden ? 0.4 : 1, transition: 'opacity 0.2s' }}>{value}</span>;
  };

  return (
    <div className="w-full h-full min-h-[300px]">
      {title && <h3 className="text-sm font-bold text-slate-700 mb-4">{title}</h3>}
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 25, right: 10, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} stroke="#94a3b8" />
          <YAxis fontSize={10} axisLine={false} stroke="#94a3b8" tickFormatter={(v) => formatNumber(v)} />
          <Tooltip formatter={customTooltipFormatter} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
          <Legend 
            onClick={handleLegendClick}
            verticalAlign="top" 
            align="center" 
            height={36} 
            iconType="circle" 
            formatter={renderLegendText}
            wrapperStyle={{ fontSize: '11px', fontWeight: 600, cursor: 'pointer' }} 
          />
          {keys.map((key, index) => (
            <Area 
              key={key} 
              hide={hiddenKeys.includes(key)}
              type="monotone" 
              dataKey={key} 
              stackId="1" 
              stroke={COLORS[index % COLORS.length]} 
              fill={COLORS[index % COLORS.length]} 
              fillOpacity={0.6}
              name={key}
            >
              <LabelList dataKey={key} position="top" fontSize={8} formatter={labelFormatter} fill="#64748b" offset={5} />
            </Area>
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const DistributionChart: React.FC<BaseProps & { hideLegend?: boolean, onSectorClick?: (entry: any) => void }> = ({ data, title, hideLegend, onSectorClick }) => {
  const total = useMemo(() => data.reduce((acc, cur) => acc + (Number(cur.value) || 0), 0), [data]);

  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);

    if (percent < 0.05) return null;

    return (
      <text x={x} y={y} fill="#1e293b" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize={10} fontWeight="black">
        {`${(percent * 100).toFixed(1)}%`}
      </text>
    );
  };

  return (
    <div className="w-full h-full flex flex-col">
      {title && <h3 className="text-sm font-bold text-slate-700 mb-2">{title}</h3>}
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie 
              data={data} 
              innerRadius="55%" 
              outerRadius="80%" 
              paddingAngle={2} 
              dataKey="value" 
              onClick={(data) => onSectorClick?.(data)}
              label={renderCustomizedLabel}
              labelLine={false}
              style={{ cursor: onSectorClick ? 'pointer' : 'default' }}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number, name: string) => {
                const ratio = total > 0 ? ((value / total) * 100).toFixed(1) : '0.0';
                return [`${formatNumber(value)} (${ratio}%)`, name];
              }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
            />
            {!hideLegend && <Legend verticalAlign="bottom" align="center" iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '10px', paddingTop: '10px', lineHeight: '18px' }} />}
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const FunnelChart: React.FC<BaseProps> = ({ data, title }) => (
  <div className="w-full h-full flex flex-col">
    {title && <h3 className="text-sm font-bold text-slate-700 mb-4">{title}</h3>}
    <div className="flex-1 min-h-0">
      <ResponsiveContainer width="100%" height="100%">
        <ReFunnelChart margin={{ top: 10, right: 20, left: 140, bottom: 10 }}>
          <Tooltip formatter={customTooltipFormatter} />
          <Funnel
            dataKey="value"
            data={data}
            isAnimationActive
          >
            <LabelList 
              position="left" 
              fill="#475569" 
              stroke="none" 
              dataKey="name" 
              fontSize={11} 
              fontWeight={700}
              offset={60}
              formatter={(name: string) => {
                const item = data.find(d => d.name === name);
                return item ? `${name} ${formatNumber(item.value)}` : name;
              }}
            />
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Funnel>
        </ReFunnelChart>
      </ResponsiveContainer>
    </div>
  </div>
);