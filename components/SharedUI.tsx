
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Filter, ArrowUpRight, ArrowDownRight, HelpCircle, ChevronLeft, ChevronRight, Check, ChevronDown, Search, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

export interface SecondaryMetric {
  label: string;
  value: string | number;
  colorClass?: string;
  labelColorClass?: string;
}

export const formatNumber = (val: string | number | undefined | null): string => {
  if (val === undefined || val === null || val === '') return '-';
  
  let num: number;
  if (typeof val === 'string') {
    // 关键修改：如果字符串包含百分号、字母或逗号，判定为已格式化，直接返回
    if (val.includes('%') || val.includes(',') || /[a-zA-Z]/.test(val.replace(/[KMW]/g, ''))) return val;
    const cleanStr = val.replace(/,/g, '').replace(/W/g, '0000').replace(/K/g, '000');
    num = parseFloat(cleanStr);
    if (isNaN(num)) return val;
  } else {
    num = val;
  }

  const absNum = Math.abs(num);
  if (absNum >= 10000) {
    return (num / 10000).toFixed(2).replace(/\.?0+$/, '') + 'W';
  } else {
    return Number.isInteger(num) ? num.toString() : num.toFixed(2).replace(/\.?0+$/, '');
  }
};

export const MultiSelect: React.FC<{ 
  label: string, 
  options: string[], 
  selectedValues: string[], 
  onChange: (vals: string[]) => void 
}> = ({ label, options, selectedValues, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleOption = (opt: string) => {
    if (opt === '全部') {
      if (selectedValues.includes('全部')) {
        onChange([]);
      } else {
        onChange(['全部', ...options.filter(o => o !== '全部')]);
      }
      return;
    }

    const newValues = selectedValues.includes(opt)
      ? selectedValues.filter(v => v !== opt && v !== '全部')
      : [...selectedValues.filter(v => v !== '全部'), opt];
    
    if (newValues.length === options.filter(o => o !== '全部').length) {
      onChange(['全部', ...newValues]);
    } else {
      onChange(newValues);
    }
  };

  const displayText = selectedValues.includes('全部') 
    ? '全部' 
    : selectedValues.length === 0 
      ? '请选择' 
      : `${selectedValues.length}个选项`;

  return (
    <div className="flex items-center space-x-2 relative" ref={containerRef}>
      <label className="text-[12px] font-bold text-slate-500 whitespace-nowrap">{label}</label>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white border border-slate-200 text-slate-800 text-[12px] font-bold rounded-lg px-3 h-8 flex items-center justify-between min-w-[120px] outline-none focus:ring-1 focus:ring-blue-500 shadow-sm transition-all"
      >
        <span className="truncate mr-2">{displayText}</span>
        <ChevronDown size={14} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full mt-1 left-[45px] z-50 bg-white border border-slate-200 rounded-xl shadow-xl min-w-[180px] max-h-60 overflow-y-auto py-2 animate-in fade-in zoom-in duration-200">
          {options.map(opt => {
            const isSelected = selectedValues.includes(opt);
            return (
              <div 
                key={opt}
                onClick={() => toggleOption(opt)}
                className="px-4 py-2 text-[12px] font-medium text-slate-700 hover:bg-blue-50 cursor-pointer flex items-center transition-colors"
              >
                <div className={`w-3.5 h-3.5 border rounded mr-2.5 flex items-center justify-center transition-all ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'}`}>
                  {isSelected && <Check size={10} className="text-white" strokeWidth={4} />}
                </div>
                <span className="flex-1 truncate">{opt}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const SearchableMultiSelect: React.FC<{ 
  label: string, 
  options: string[], 
  selectedValues: string[], 
  onChange: (vals: string[]) => void,
  placeholder?: string
}> = ({ label, options, selectedValues, onChange, placeholder = "输入关键字搜索..." }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const filteredOptions = options.filter(opt => 
    opt === '全部' || opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleOption = (opt: string) => {
    if (opt === '全部') {
      if (selectedValues.includes('全部')) {
        onChange([]);
      } else {
        onChange(['全部', ...options.filter(o => o !== '全部')]);
      }
      return;
    }

    const newValues = selectedValues.includes(opt)
      ? selectedValues.filter(v => v !== opt && v !== '全部')
      : [...selectedValues.filter(v => v !== '全部'), opt];
    
    if (newValues.length === options.filter(o => o !== '全部').length) {
      onChange(['全部', ...newValues]);
    } else {
      onChange(newValues);
    }
  };

  const displayText = selectedValues.includes('全部') 
    ? '全部' 
    : selectedValues.length === 0 
      ? '请选择' 
      : `${selectedValues.length}个选项`;

  return (
    <div className="flex items-center space-x-2 relative" ref={containerRef}>
      <label className="text-[12px] font-bold text-slate-500 whitespace-nowrap">{label}</label>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white border border-slate-200 text-slate-800 text-[12px] font-bold rounded-lg px-3 h-8 flex items-center justify-between min-w-[140px] outline-none focus:ring-1 focus:ring-blue-500 shadow-sm transition-all"
      >
        <span className="truncate mr-2">{displayText}</span>
        <ChevronDown size={14} className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full mt-1 left-0 md:left-[45px] z-50 bg-white border border-slate-200 rounded-xl shadow-2xl min-w-[220px] max-h-[350px] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
          <div className="p-2 bg-slate-50 border-b border-slate-100">
            <div className="relative">
              <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input 
                ref={inputRef}
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-white border border-slate-200 rounded-md pl-8 pr-3 py-1.5 text-[11px] outline-none focus:ring-1 focus:ring-blue-400 focus:border-blue-400 transition-all shadow-inner"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto py-1 custom-scrollbar max-h-[280px]">
            {filteredOptions.length > 0 ? (
              filteredOptions.map(opt => {
                const isSelected = selectedValues.includes(opt);
                return (
                  <div 
                    key={opt}
                    onClick={() => toggleOption(opt)}
                    className="px-4 py-2 text-[11px] font-medium text-slate-700 hover:bg-blue-50 cursor-pointer flex items-center transition-colors"
                  >
                    <div className={`w-3.5 h-3.5 border rounded mr-2.5 flex items-center justify-center transition-all ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'}`}>
                      {isSelected && <Check size={10} className="text-white" strokeWidth={4} />}
                    </div>
                    <span className="flex-1 truncate">{opt}</span>
                  </div>
                );
              })
            ) : (
              <div className="px-4 py-6 text-center text-slate-400 text-[11px] italic">
                未找到匹配结果
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const MetricCard: React.FC<{ 
  label: string, 
  value?: string | number, 
  subValue?: string, 
  infoValue?: string | number,
  tooltip?: string,
  tooltipPosition?: 'left' | 'right' | 'center',
  completion?: number, 
  completionLabel?: string,
  yoy?: string,
  mom?: string,
  budget?: string | number,
  budgetLabel?: string,
  secondaryMetrics?: SecondaryMetric[],
  labelColorClass?: string,
}> = ({ label, value, infoValue, tooltip, tooltipPosition = 'center', completion, completionLabel = '达成率', yoy, mom, budget, budgetLabel = '预算目标', secondaryMetrics, labelColorClass }) => {
  const displayValue = formatNumber(value);

  const renderTrend = (val: string | undefined, labelStr: string) => {
    if (!val) return null;
    
    // 判断是否下降
    const isDown = val.includes('-') || val.includes('↘') || val.includes('↓') || val.includes('down');
    // 统一规则：上升为红色 (rose-500)，下降为绿色 (emerald-500)
    const colorClass = isDown ? 'text-emerald-500' : 'text-rose-500';
    const displayVal = val.replace(/[+\-↑↓↗↘]/g, '').replace(/up/i, '').replace(/down/i, '').trim();
    
    return (
      <div className="flex items-center space-x-2">
        <span className="text-[11px] text-slate-400 font-medium min-w-[24px]">{labelStr}</span>
        <span className={`text-[11px] font-bold flex items-center ${colorClass}`}>
          {isDown ? <ArrowDownRight className="w-3 h-3 mr-0.5" /> : <ArrowUpRight className="w-3 h-3 mr-0.5" />}
          {displayVal}
        </span>
      </div>
    );
  };

  const getTooltipClasses = () => {
    switch (tooltipPosition) {
      case 'left': return 'left-0 translate-x-0';
      case 'right': return 'right-0 translate-x-0';
      case 'center': default: return 'left-1/2 -translate-x-1/2';
    }
  };

  const getArrowClasses = () => {
    switch (tooltipPosition) {
      case 'left': return 'left-4 translate-x-0';
      case 'right': return 'right-4 translate-x-0';
      case 'center': default: return 'left-1/2 -translate-x-1/2';
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between h-full hover:border-blue-300 hover:shadow-md transition-all group relative">
      <div className="flex flex-col flex-grow">
        <div className="flex items-center space-x-1 mb-2">
          <span className={`text-[12px] font-bold tracking-wider ${labelColorClass || 'text-slate-500'}`}>{label}</span>
          {tooltip && (
            <div className="relative inline-block leading-none">
              <HelpCircle className="w-3 h-3 text-slate-300 cursor-help hover:text-blue-400 transition-colors" />
              <div className={`absolute bottom-full mb-3 hidden group-hover:block z-[99] w-72 p-4 bg-slate-900/95 backdrop-blur-md text-white text-[10px] rounded-lg shadow-2xl whitespace-pre-wrap leading-relaxed border border-white/10 ${getTooltipClasses()}`}>
                <div className="relative z-10">{tooltip}</div>
                <div className={`absolute -bottom-1 w-2.5 h-2.5 bg-slate-900 border-r border-b border-white/10 rotate-45 ${getArrowClasses()}`}></div>
              </div>
            </div>
          )}
        </div>
        
        <div className="text-2xl font-extrabold text-slate-900 mb-1">{displayValue}</div>

        {infoValue && (
          <div className="text-[11px] font-bold text-slate-400 mb-3 bg-slate-50/80 px-2 py-0.5 rounded border border-slate-100 w-fit">
            {typeof infoValue === 'number' ? formatNumber(infoValue) : infoValue}
          </div>
        )}

        <div className="space-y-1.5 mb-4">
          {yoy && renderTrend(yoy, '同比')}
          {mom && renderTrend(mom, '环比')}
          {budget && (
            <div className="flex justify-between items-center text-[11px]">
              <span className="text-slate-400 font-medium">{budgetLabel}</span>
              <span className="text-slate-700 font-bold">{formatNumber(budget)}</span>
            </div>
          )}
        </div>
      </div>

      <div className="mt-auto">
        {completion !== undefined && (
          <div className="pt-3 border-t border-slate-50 mb-3">
            <div className="flex justify-between text-[10px] font-bold mb-1">
              <span className="text-slate-400">{completionLabel}</span>
              <span className="text-blue-600">{completion}%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-600 rounded-full transition-all duration-1000" 
                style={{ width: `${Math.min(completion, 100)}%` }}
              ></div>
            </div>
          </div>
        )}

        {secondaryMetrics && (
          <div className={`space-y-1 ${completion === undefined ? 'pt-3 border-t border-slate-50' : ''}`}>
            {secondaryMetrics.map((sm, idx) => (
              <div key={idx} className="flex justify-between items-center text-[11px]">
                <span className={sm.labelColorClass || "text-slate-400 font-medium"}>{sm.label}</span>
                <span className={`font-bold ${sm.colorClass || "text-slate-700"}`}>{formatNumber(sm.value)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const FilterBar: React.FC<{ children: React.ReactNode, extra?: React.ReactNode }> = ({ children, extra }) => (
  <div className="sticky top-0 z-40 bg-[#f8fafc] pt-4 pb-2 -mx-6 px-6 mb-4">
    <div className="bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-6">
      <div className="flex items-center text-slate-400 border-r border-slate-100 pr-5 h-6">
        <Filter className="w-4 h-4 mr-2 text-blue-500" />
        <span className="text-[12px] font-bold text-slate-700">全局筛选</span>
      </div>
      <div className="flex flex-wrap items-center gap-5 flex-1">
        {children}
      </div>
    </div>
    {extra && <div className="mt-3">{extra}</div>}
  </div>
);

export const SegmentedControl: React.FC<{ 
  label: string, 
  options: string[], 
  value: string, 
  onChange: (val: string) => void 
}> = ({ label, options, value, onChange }) => (
  <div className="flex items-center space-x-3">
    <span className="text-[12px] font-bold text-slate-500">{label}</span>
    <div className="flex bg-slate-100 p-0.5 rounded-lg border border-slate-200">
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-4 py-1 text-[11px] font-bold rounded-md transition-all ${
            value === opt 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

export const Select: React.FC<{ label: string, options: string[], value: string, onChange: (val: string) => void }> = ({ label, options, value, onChange }) => (
  <div className="flex items-center space-x-2">
    <label className="text-[12px] font-bold text-slate-500">{label}</label>
    <select 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="bg-white border border-slate-200 text-slate-800 text-[12px] font-bold rounded-lg px-2 h-8 outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
    >
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);

export const Section: React.FC<{ title?: string, children: React.ReactNode, className?: string, icon?: React.ReactNode }> = ({ title, children, className, icon }) => (
  <div className={`mb-8 ${className}`}>
    {title && (
      <div className="flex items-center space-x-2 mb-4">
        <div className="w-1 h-4 bg-blue-600 rounded-full"></div>
        <h3 className="text-[14px] font-bold text-slate-800">{title}</h3>
        {icon}
      </div>
    )}
    {children}
  </div>
);

/**
 * 通用排序辅助函数
 */
const getRawCellValue = (cell: any): string | number => {
  if (cell === null || cell === undefined) return '';
  
  let val = cell;
  // 如果是对象（含rowSpan包装或React元素）
  if (typeof cell === 'object') {
    if (cell.content !== undefined) val = cell.content;
    else if (React.isValidElement(cell)) {
      // 深度提取文本内容
      const extractText = (node: any): string => {
        if (!node) return '';
        if (typeof node === 'string' || typeof node === 'number') return String(node);
        if (Array.isArray(node)) return node.map(extractText).join('');
        if (node.props?.children) return extractText(node.props.children);
        return '';
      };
      val = extractText(cell);
    }
  }

  const str = String(val).replace(/,/g, '').trim();
  
  // 智能解析数值、百分比、W单位
  if (str.endsWith('%')) return parseFloat(str.replace('%', '')) || 0;
  if (str.toUpperCase().endsWith('W')) return (parseFloat(str.substring(0, str.length - 1)) * 10000) || 0;
  if (str.toUpperCase().endsWith('K')) return (parseFloat(str.substring(0, str.length - 1)) * 1000) || 0;
  
  const num = parseFloat(str);
  return isNaN(num) ? str.toLowerCase() : num;
};

export const Table: React.FC<{ 
  headers: string[], 
  rows: any[][], 
  stickyCount?: number, 
  maxHeight?: string,
  pageSize?: number,
  columnWidths?: number[]
}> = ({ headers, rows, stickyCount = 1, maxHeight, pageSize = 8, columnWidths = [] }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState<{ key: number, direction: 'asc' | 'desc' | null }>({ key: -1, direction: null });

  // 排序后的行数据
  const sortedRows = useMemo(() => {
    if (sortConfig.key === -1 || !sortConfig.direction) return rows;

    return [...rows].sort((a, b) => {
      const valA = getRawCellValue(a[sortConfig.key]);
      const valB = getRawCellValue(b[sortConfig.key]);

      if (valA === valB) return 0;
      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      return sortConfig.direction === 'asc' ? 1 : -1;
    });
  }, [rows, sortConfig]);

  const totalPages = Math.ceil(sortedRows.length / pageSize);
  const currentRows = sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (index: number) => {
    let direction: 'asc' | 'desc' | null = 'asc';
    if (sortConfig.key === index && sortConfig.direction === 'asc') direction = 'desc';
    else if (sortConfig.key === index && sortConfig.direction === 'desc') direction = null;
    
    setSortConfig({ key: direction ? index : -1, direction });
    setCurrentPage(1); // 排序后重置到第一页
  };

  const getStickyStyles = (index: number) => {
    if (index >= stickyCount) return {
      minWidth: '100px', 
    } as React.CSSProperties;
    
    let left = 0;
    for (let i = 0; i < index; i++) {
      left += columnWidths[i] || 100; 
    }
    
    const width = columnWidths[index] || 100;
    const isLastSticky = index === stickyCount - 1;

    return {
      position: 'sticky',
      left: `${left}px`,
      minWidth: `${width}px`,
      width: `${width}px`,
      zIndex: 20,
      boxShadow: isLastSticky ? '4px 0 8px -4px rgba(0,0,0,0.15)' : 'none',
      borderRight: isLastSticky ? '1px solid #e2e8f0' : 'none'
    } as React.CSSProperties;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto custom-scrollbar">
        <table className="min-w-full text-[12px] text-left border-collapse table-auto">
          <thead className="bg-slate-50 text-slate-500 font-bold border-b border-slate-200">
            <tr>
              {headers.map((h, i) => (
                <th 
                  key={i} 
                  style={getStickyStyles(i)}
                  onClick={() => handleSort(i)}
                  className={`px-5 py-3.5 whitespace-nowrap bg-slate-50 transition-colors cursor-pointer hover:bg-slate-100 group select-none ${i < stickyCount ? 'z-30' : ''}`}
                >
                  <div className="flex items-center space-x-1">
                    <span>{h}</span>
                    <span className={`transition-opacity ${sortConfig.key === i ? 'opacity-100 text-blue-600' : 'opacity-20 group-hover:opacity-100'}`}>
                      {sortConfig.key === i && sortConfig.direction === 'asc' ? <ArrowUp size={12} /> : 
                       sortConfig.key === i && sortConfig.direction === 'desc' ? <ArrowDown size={12} /> : 
                       <ArrowUpDown size={12} />}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {currentRows.map((row, i) => {
              const isHighlightRow = row.some(cell => {
                const cellContent = (cell?.content !== undefined ? cell.content : cell);
                if (typeof cellContent === 'string') {
                  return cellContent.includes('小计') || cellContent.includes('总计');
                }
                return false;
              });

              return (
                <tr key={i} className={`transition-colors group ${isHighlightRow ? 'bg-slate-100 font-bold' : 'hover:bg-blue-50/30'}`}>
                  {row.map((cell, j) => {
                    if (cell && typeof cell === 'object' && cell.rowSpan === 0) {
                      return null;
                    }

                    const content = (cell && typeof cell === 'object' && cell.content !== undefined) ? cell.content : cell;
                    const rowSpan = (cell && typeof cell === 'object' && cell.rowSpan !== undefined) ? cell.rowSpan : 1;

                    return (
                      <td 
                        key={j} 
                        rowSpan={rowSpan}
                        style={getStickyStyles(j)}
                        className={`px-5 py-3.5 whitespace-nowrap group-hover:bg-blue-50/30 transition-colors ${j < stickyCount ? 'font-bold text-slate-900' : 'text-slate-600'} ${isHighlightRow ? 'bg-slate-100' : 'bg-white'}`}
                      >
                        {content}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="px-4 py-3 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[10px] text-slate-400 font-bold">共 {sortedRows.length} 条记录</span>
          <div className="flex space-x-1">
            <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1} className="p-1 rounded hover:bg-white border disabled:opacity-30 transition-all"><ChevronLeft size={14}/></button>
            <div className="flex items-center px-2">
               <span className="text-[11px] font-bold text-blue-600">{currentPage}</span>
               <span className="px-1 text-slate-300">/</span>
               <span className="text-[11px] font-bold text-slate-500">{totalPages}</span>
            </div>
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages} className="p-1 rounded hover:bg-white border disabled:opacity-30 transition-all"><ChevronRight size={14}/></button>
          </div>
        </div>
      )}
    </div>
  );
};
