import React from 'react';
import { 
  LayoutDashboard, 
  Sparkles, 
  GitCompare, 
  Terminal, 
  History, 
  PlusCircle 
} from 'lucide-react';

// Custom inline SVG for Instagram icon to avoid lucide version mismatches
const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onReset: () => void;
  currentUsername: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  onReset,
  currentUsername 
}) => {
  const menuItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'insights', label: 'AI Insights', icon: Sparkles },
    { id: 'compare', label: 'Compare Profiles', icon: GitCompare },
    { id: 'api', label: 'Integration & API', icon: Terminal },
    { id: 'history', label: 'History Logs', icon: History },
  ];

  return (
    <aside className="w-64 border-r border-zinc-800 bg-zinc-900 flex flex-col h-screen flex-shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-zinc-800 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-brand-500/20">
          <Instagram className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-extrabold text-zinc-100 tracking-tight leading-none">InstaBiz AI</h1>
          <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">Analyzer</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/10'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
              }`}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Current Active Profile / Footer Action */}
      <div className="p-4 border-t border-zinc-800 bg-zinc-950/40">
        {currentUsername && (
          <div className="mb-4 px-3 py-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Analyzing profile</span>
            <span className="text-xs font-semibold text-brand-400 truncate block mt-0.5">@{currentUsername}</span>
          </div>
        )}
        
        <button
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-400 hover:bg-brand-500/20 active:scale-95 text-xs font-bold transition duration-200"
        >
          <PlusCircle className="w-4 h-4" />
          Analyze New URL
        </button>
      </div>
    </aside>
  );
};
export default Sidebar;
