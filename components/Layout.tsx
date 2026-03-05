
import React, { useState } from 'react';
import { DASHBOARDS } from '../constants';
import { DashboardType } from '../types';
import { 
  ChevronDown, 
  ChevronRight, 
  Folder, 
  Bell, 
  HelpCircle, 
  Download,
  SearchIcon,
  MoreVertical,
  ChevronLeft
} from 'lucide-react';

interface LayoutProps {
  currentDashboard: DashboardType;
  setDashboard: (id: DashboardType) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentDashboard, setDashboard, children }) => {
  const [isFolderOpen, setIsFolderOpen] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const currentDashboardLabel = DASHBOARDS.find(d => d.id === currentDashboard)?.label;

  return (
    <div className="flex flex-col h-screen bg-[#f0f2f5] overflow-hidden">
      {/* Top Primary Navigation */}
      <header className="h-12 bg-[#262d38] flex items-center justify-between px-4 shrink-0 text-slate-300 z-30 shadow-md">
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-rose-500 rounded flex items-center justify-center">
              <span className="text-white text-[10px] font-bold">FN</span>
            </div>
            <h1 className="text-sm font-bold text-white tracking-tight hidden md:block">财务运营分析平台</h1>
          </div>
          
          <nav className="flex items-center h-full overflow-x-auto no-scrollbar">
            {['看板中心', '预算配置', '权限设置'].map((item, idx) => (
              <button 
                key={item} 
                className={`px-4 h-12 text-xs font-bold transition-colors hover:text-white whitespace-nowrap ${idx === 0 ? 'text-white border-b-2 border-rose-500 bg-slate-800/50' : 'text-slate-400'}`}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="帮助"><HelpCircle size={16} /></button>
          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="通知"><Bell size={16} /></button>
          <button className="p-1.5 hover:bg-slate-700 rounded transition-colors" title="搜索"><SearchIcon size={16} /></button>
          <div className="flex items-center space-x-2 pl-2 border-l border-slate-700 ml-2">
            <div className="w-6 h-6 rounded-full bg-rose-600 flex items-center justify-center text-[10px] font-bold text-white border border-slate-600">
              M
            </div>
            <span className="text-[11px] font-bold text-white">财务经理</span>
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        <aside 
          className={`bg-white border-r border-slate-200 flex flex-col shrink-0 z-20 transition-all duration-300 relative shadow-sm ${isSidebarCollapsed ? 'w-[52px]' : 'w-[240px]'}`}
        >
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="absolute -right-3 top-20 z-50 w-6 h-6 bg-white border border-slate-200 rounded-full flex items-center justify-center shadow-md text-slate-400 hover:text-rose-600 hover:scale-110 transition-all cursor-pointer"
          >
            {isSidebarCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>

          <nav className="flex-1 overflow-y-auto px-1 py-4">
            <div className="space-y-0.5">
              {!isSidebarCollapsed ? (
                <>
                  <div className="pt-1">
                    <button 
                      onClick={() => setIsFolderOpen(!isFolderOpen)}
                      className="w-full flex items-center px-2 py-1.5 text-[12px] text-slate-800 font-bold hover:bg-slate-50 rounded"
                    >
                      {isFolderOpen ? <ChevronDown size={14} className="mr-1" /> : <ChevronRight size={14} className="mr-1" />}
                      <Folder size={14} className="mr-2 text-rose-500 fill-rose-100" />
                      多平台运营看板
                    </button>
                    
                    {isFolderOpen && (
                      <div className="ml-6 space-y-0.5 mt-0.5 border-l border-slate-100 pl-1">
                        {DASHBOARDS.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => setDashboard(item.id)}
                            className={`w-full flex items-center px-3 py-2 text-[11px] transition-all rounded ${
                              currentDashboard === item.id 
                                ? 'bg-rose-50 text-rose-600 font-bold border-r-2 border-rose-600 rounded-r-none' 
                                : 'text-slate-500 hover:bg-slate-50'
                            }`}
                          >
                            <span className={`mr-2 ${currentDashboard === item.id ? 'text-rose-600' : 'text-slate-400'}`}>{item.icon}</span>
                            {item.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center space-y-4 pt-4">
                  <Folder size={18} className="text-rose-500 fill-rose-100" />
                  {DASHBOARDS.map((item) => (
                    <button 
                      key={item.id} 
                      onClick={() => setDashboard(item.id)} 
                      title={item.label}
                      className={`p-2 rounded-lg transition-all ${currentDashboard === item.id ? 'bg-rose-100 text-rose-600 shadow-sm' : 'text-slate-400 hover:bg-slate-50'}`}
                    >
                      {React.cloneElement(item.icon as React.ReactElement<any>, { size: 18 })}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>
          
          <div className="p-3 border-t border-slate-100 text-[10px] text-slate-400 text-center font-bold">
            {isSidebarCollapsed ? '©' : '© 2025 广州红之财务部'}
          </div>
        </aside>

        <div className="flex-1 flex flex-col overflow-hidden">
          <header className="h-12 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 shadow-sm z-10">
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-4 bg-rose-600 rounded-full"></div>
              <h2 className="text-[15px] font-bold text-slate-800">
                {currentDashboardLabel}
              </h2>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center px-3 py-1.5 text-[11px] bg-white border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 font-bold transition-all shadow-sm">
                <Download size={14} className="mr-1.5" /> 导出报告
              </button>
              <button className="p-1.5 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors">
                <MoreVertical size={16} />
              </button>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-6 pb-6 pt-0 bg-[#f8fafc]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
