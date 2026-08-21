import React from 'react';
import { 
  UserCheck, 
  FileText, 
  Sun, 
  Moon, 
  ChevronsUpDown, 
  Search 
} from 'lucide-react';
import type { InstagramProfile } from '../services/instagramEngine';

interface HeaderProps {
  history: InstagramProfile[];
  activeProfile: InstagramProfile | null;
  onSelectProfile: (username: string) => void;
  onAddToCrm: () => void;
  onGenerateReport: () => void;
  themeMode: 'dark' | 'light';
  toggleTheme: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  history,
  activeProfile,
  onSelectProfile,
  onAddToCrm,
  onGenerateReport,
  themeMode,
  toggleTheme,
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-900 px-6 flex items-center justify-between flex-shrink-0 relative z-20">
      
      {/* Search & Select dropdown */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full flex items-center">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search past logs by username..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-zinc-300 placeholder-zinc-500 focus:outline-none focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30"
          />
        </div>

        {/* History Select dropdown */}
        {history.length > 0 && (
          <div className="relative group flex items-center">
            <span className="text-[10px] text-zinc-500 mr-2 font-bold uppercase tracking-wider hidden sm:inline">Logs:</span>
            <div className="relative">
              <select
                value={activeProfile?.username || ''}
                onChange={(e) => onSelectProfile(e.target.value)}
                className="appearance-none bg-zinc-950 border border-zinc-800 rounded-lg pl-3 pr-8 py-1.5 text-xs font-semibold text-zinc-300 focus:outline-none focus:border-brand-500/50 cursor-pointer min-w-[140px]"
              >
                <option value="" disabled>Select profile</option>
                {history.map((profile) => (
                  <option key={profile.username} value={profile.username}>
                    @{profile.username}
                  </option>
                ))}
              </select>
              <ChevronsUpDown className="w-3.5 h-3.5 text-zinc-500 absolute right-2.5 top-2.5 pointer-events-none" />
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-3">
        {activeProfile && (
          <>
            <button
              onClick={onAddToCrm}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-600/20 active:scale-95 text-xs font-semibold transition duration-150"
            >
              <UserCheck className="w-3.5 h-3.5" />
              Add to CRM
            </button>
            <button
              onClick={onGenerateReport}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-600/20 active:scale-95 text-xs font-semibold transition duration-150"
            >
              <FileText className="w-3.5 h-3.5" />
              Generate Report
            </button>
          </>
        )}

        {/* Vertical Divider */}
        <div className="h-6 w-px bg-zinc-800 mx-1" />

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition duration-150"
          title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {themeMode === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-indigo-400" />
          )}
        </button>
      </div>
    </header>
  );
};
export default Header;
