import React from 'react';
import { 
  MapPin, 
  Mail, 
  Phone, 
  FileText, 
  Copy, 
  Download, 
  TrendingUp, 
  Sparkles, 
  Users, 
  ChevronRight, 
  Trash2, 
  Layers, 
  ArrowUpRight
} from 'lucide-react';
import type { InstagramProfile } from '../services/instagramEngine';
import { CompareView } from './CompareView';
import { ApiSection } from './ApiSection';
import { useToast } from './Toast';

// Custom inline SVG for Instagram icon to avoid lucide version mismatches
const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface DashboardProps {
  activeProfile: InstagramProfile | null;
  history: InstagramProfile[];
  onSelectProfile: (username: string) => void;
  onDeleteProfile: (username: string) => void;
  onReset: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  searchQuery: string;
}

export const Dashboard: React.FC<DashboardProps> = ({
  activeProfile,
  history,
  onSelectProfile,
  onDeleteProfile,
  onReset,
  activeTab,
  setActiveTab,
  searchQuery,
}) => {
  const { showToast } = useToast();

  if (!activeProfile) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center bg-zinc-950 p-6">
        <div className="text-center max-w-sm space-y-4">
          <Instagram className="w-12 h-12 text-zinc-700 mx-auto animate-pulse" />
          <h3 className="text-lg font-bold text-zinc-300">No profile selected</h3>
          <p className="text-xs text-zinc-500">Please analyze a profile or pick a demo from the landing page to load the analytics workspace.</p>
          <button onClick={onReset} className="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold">
            Go to Landing Page
          </button>
        </div>
      </div>
    );
  }

  // 1. Copy JSON functionality
  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(activeProfile, null, 2));
    showToast('Profile JSON copied to clipboard!');
  };

  // 2. Export JSON file functionality
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(activeProfile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `instabiz_analysis_${activeProfile.username}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('JSON exported successfully!');
  };

  // 3. Export CSV file functionality
  const handleExportCsv = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Username', activeProfile.username],
      ['Full Name', activeProfile.fullName],
      ['Bio', activeProfile.bio.replace(/,/g, ';')],
      ['Category', activeProfile.category],
      ['Followers', activeProfile.followersCount.toString()],
      ['Following', activeProfile.followingCount.toString()],
      ['Posts Count', activeProfile.postsCount.toString()],
      ['Business Type', activeProfile.businessType],
      ['BI Score', activeProfile.biScore.toString()],
      ['AI Confidence Score', activeProfile.confidenceScore.toString()],
      ['Lead Interest Level', activeProfile.leadInterest],
      ['Recommended Outreach Action', activeProfile.recommendedAction.replace(/,/g, ';')],
      ['Scraped Timestamp', activeProfile.analyzedAt]
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + rows.map(e => e.join(",")).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `instabiz_analysis_${activeProfile.username}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('CSV exported successfully!');
  };

  const getLeadColorClass = (level: 'High' | 'Medium' | 'Low') => {
    if (level === 'High') return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (level === 'Medium') return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return 'bg-zinc-800 text-zinc-400 border-zinc-700';
  };

  const filteredHistory = history.filter(p => 
    p.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="flex-1 bg-zinc-950 overflow-y-auto p-6 md:p-8 relative">
      
      {/* Tab Render Switcher */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          
          {/* Header Profile Meta Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            {/* Ambient Background Gradient for Header */}
            <div className="absolute top-0 right-0 w-80 h-40 bg-gradient-to-l from-brand-600/10 to-transparent pointer-events-none rounded-r-2xl" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="flex items-start gap-4">
                <img 
                  src={activeProfile.avatarUrl} 
                  alt={activeProfile.username} 
                  className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover border border-zinc-800 shadow-md"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-xl md:text-2xl font-extrabold text-zinc-100">{activeProfile.fullName}</h2>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-500/10 text-brand-400 border border-brand-500/20">
                      {activeProfile.category}
                    </span>
                  </div>
                  <a 
                    href={`https://instagram.com/${activeProfile.username}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-sm font-semibold text-zinc-400 hover:text-brand-400 inline-flex items-center gap-1 transition"
                  >
                    @{activeProfile.username}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <p className="text-xs md:text-sm text-zinc-300 max-w-2xl mt-1 leading-relaxed">{activeProfile.bio}</p>
                </div>
              </div>

              {/* Statistics Panel */}
              <div className="flex items-center gap-6 bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/50">
                <div className="text-center px-1">
                  <span className="text-lg md:text-xl font-black text-zinc-100 block">
                    {activeProfile.followersCount >= 10000 
                      ? `${(activeProfile.followersCount / 1000).toFixed(1)}k` 
                      : activeProfile.followersCount}
                  </span>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Followers</span>
                </div>
                <div className="w-px h-8 bg-zinc-800" />
                <div className="text-center px-1">
                  <span className="text-lg md:text-xl font-black text-zinc-100 block">
                    {activeProfile.followingCount.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Following</span>
                </div>
                <div className="w-px h-8 bg-zinc-800" />
                <div className="text-center px-1">
                  <span className="text-lg md:text-xl font-black text-zinc-100 block">
                    {activeProfile.postsCount.toLocaleString()}
                  </span>
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Posts</span>
                </div>
              </div>
            </div>

            {/* Direct Contact Info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-zinc-800/80 mt-6 pt-5 text-xs text-zinc-400">
              <div className="flex items-center gap-2 bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-850">
                <Mail className="w-4 h-4 text-zinc-500" />
                <span className="truncate" title={activeProfile.contactInfo.email}>{activeProfile.contactInfo.email}</span>
              </div>
              <div className="flex items-center gap-2 bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-850">
                <Phone className="w-4 h-4 text-zinc-500" />
                <span className="truncate">{activeProfile.contactInfo.phone}</span>
              </div>
              <div className="flex items-center gap-2 bg-zinc-950/40 p-2.5 rounded-lg border border-zinc-850">
                <MapPin className="w-4 h-4 text-zinc-500" />
                <span className="truncate">{activeProfile.contactInfo.location}</span>
              </div>
            </div>
          </div>

          {/* Scores Overview Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Radial Gauge: Business Intelligence Score */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-lg relative">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-2">BI Score</span>
              
              <div className="relative w-28 h-28 flex items-center justify-center">
                {/* SVG Progress Circle */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" stroke="#18181b" strokeWidth="8" fill="transparent" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="42" 
                    stroke="url(#biScoreGrad)" 
                    strokeWidth="8" 
                    fill="transparent"
                    strokeDasharray="263.89"
                    strokeDashoffset={263.89 - (activeProfile.biScore / 100) * 263.89}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="biScoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#4f46e5" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-zinc-100">{activeProfile.biScore}</span>
                  <span className="text-[9px] text-zinc-500 font-bold">/ 100</span>
                </div>
              </div>

              <span className="text-xs text-zinc-400 font-medium mt-3">Business Funnel Grade</span>
            </div>

            {/* Radial Gauge: AI Confidence */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-lg relative">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider mb-2">AI Confidence</span>
              
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="42" stroke="#18181b" strokeWidth="6" fill="transparent" />
                  <circle 
                    cx="50" 
                    cy="50" 
                    r="42" 
                    stroke="#8b5cf6" 
                    strokeWidth="6" 
                    fill="transparent"
                    strokeDasharray="263.89"
                    strokeDashoffset={263.89 - (activeProfile.confidenceScore / 100) * 263.89}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-2xl font-black text-zinc-100">{activeProfile.confidenceScore}%</span>
                  <span className="text-[9px] text-zinc-500 font-bold">ACCURACY</span>
                </div>
              </div>

              <span className="text-xs text-zinc-400 font-medium mt-3">Profile Clarity Metric</span>
            </div>

            {/* Lead Status Card */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between shadow-lg">
              <div className="space-y-1">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Lead Interest level</span>
                <div className="flex items-center gap-2.5 pt-1">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-bold ${getLeadColorClass(activeProfile.leadInterest)}`}>
                    <span className="relative flex h-2 w-2">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        activeProfile.leadInterest === 'High' ? 'bg-emerald-400' : activeProfile.leadInterest === 'Medium' ? 'bg-amber-400' : 'bg-zinc-400'
                      }`}></span>
                      <span className={`relative inline-flex rounded-full h-2 w-2 ${
                        activeProfile.leadInterest === 'High' ? 'bg-emerald-500' : activeProfile.leadInterest === 'Medium' ? 'bg-amber-500' : 'bg-zinc-500'
                      }`}></span>
                    </span>
                    {activeProfile.leadInterest} Warmth
                  </span>
                </div>
              </div>

              <div className="space-y-1 pt-3 border-t border-zinc-800/60 mt-3">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Business Type</span>
                <span className="text-xs font-bold text-zinc-200">
                  {activeProfile.businessType} Archetype
                </span>
                <p className="text-[11px] text-zinc-400 leading-relaxed mt-0.5">
                  {activeProfile.businessType === 'B2B' 
                    ? 'Targets corporate services and professionals.' 
                    : activeProfile.businessType === 'B2C' 
                      ? 'Targets direct retail and consumer sales.' 
                      : 'Hybrid business-to-consumer and wholesale.'}
                </p>
              </div>
            </div>

            {/* Recommended Action Card */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between shadow-lg md:col-span-1">
              <div>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mb-1">Recommended Outreach Action</span>
                <p className="text-xs font-bold text-zinc-100 leading-normal mt-1">
                  {activeProfile.recommendedAction}
                </p>
              </div>
              <button 
                onClick={() => setActiveTab('insights')} 
                className="w-full flex items-center justify-between text-xs text-brand-400 font-semibold hover:text-brand-300 transition mt-4 pt-3 border-t border-zinc-800/60"
              >
                View detailed AI reasoning
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Business Extraction details */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Left: General Business extraction details */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4 md:col-span-2">
              <h3 className="text-sm font-bold text-zinc-200 flex items-center gap-2 border-b border-zinc-800 pb-3">
                <Layers className="w-4 h-4 text-brand-400" />
                Semantic Profile Extractions
              </h3>

              <div className="space-y-3.5">
                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Business Description</span>
                  <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
                    {activeProfile.businessDescription}
                  </p>
                </div>

                <div>
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Detected Services</span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {activeProfile.detectedServices.map(service => (
                      <span key={service} className="px-2.5 py-1 rounded-lg text-xs bg-zinc-950 text-zinc-300 border border-zinc-800 font-medium">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Actions Quick Panel */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-zinc-200 border-b border-zinc-800 pb-3">Export Intelligence</h3>
              <div className="space-y-2.5 pt-1">
                <button 
                  onClick={handleCopyJson}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:border-zinc-700 hover:text-zinc-200 text-xs font-semibold transition"
                >
                  <span className="flex items-center gap-2">
                    <Copy className="w-4 h-4 text-zinc-500" />
                    Copy Profile JSON
                  </span>
                  <ChevronRight className="w-4.5 h-4.5 text-zinc-600" />
                </button>

                <button 
                  onClick={handleExportJson}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:border-zinc-700 hover:text-zinc-200 text-xs font-semibold transition"
                >
                  <span className="flex items-center gap-2">
                    <Download className="w-4 h-4 text-zinc-500" />
                    Download JSON File
                  </span>
                  <ChevronRight className="w-4.5 h-4.5 text-zinc-600" />
                </button>

                <button 
                  onClick={handleExportCsv}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-300 hover:bg-zinc-900 hover:border-zinc-700 hover:text-zinc-200 text-xs font-semibold transition"
                >
                  <span className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-zinc-500" />
                    Download CSV Report
                  </span>
                  <ChevronRight className="w-4.5 h-4.5 text-zinc-600" />
                </button>
              </div>
            </div>

          </div>

          {/* Charts: Content themes and target audience */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Content Themes Horizontal Bar Chart */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-zinc-200 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand-400" />
                  Content Themes Distribution
                </h3>
                <p className="text-[10px] text-zinc-500 font-medium">Estimated post volume per theme extracted from captions</p>
              </div>

              <div className="space-y-3 pt-2">
                {activeProfile.contentThemes.map((item, index) => (
                  <div key={item.theme} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-zinc-300">{item.theme}</span>
                      <span className="text-brand-400 font-bold">{item.percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden border border-zinc-850">
                      <div 
                        className={`h-full bg-gradient-to-r transition-all duration-1000 ease-out`}
                        style={{ 
                          width: `${item.percentage}%`,
                          backgroundImage: index === 0 
                            ? 'linear-gradient(to right, #8b5cf6, #6366f1)' 
                            : index === 1 
                              ? 'linear-gradient(to right, #6366f1, #3b82f6)' 
                              : 'linear-gradient(to right, #4f46e5, #a78bfa)'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Target Audience Horizontal Bar Chart */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-zinc-200 flex items-center gap-2">
                  <Users className="w-4 h-4 text-brand-400" />
                  Target Audience Demographics
                </h3>
                <p className="text-[10px] text-zinc-500 font-medium">Interest indicators based on client engagement personas</p>
              </div>

              <div className="space-y-3 pt-2">
                {activeProfile.targetAudience.map((item) => (
                  <div key={item.group} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-medium">
                      <span className="text-zinc-300">{item.group}</span>
                      <span className="text-indigo-400 font-bold">{item.percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-zinc-950 rounded-full overflow-hidden border border-zinc-850">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-brand-500 transition-all duration-1000 ease-out"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {activeTab === 'insights' && (
        <div className="space-y-6">
          
          {/* AI Insights & Reasoning block */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            
            <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-brand-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-zinc-100">AI Inference Explanations</h2>
                <p className="text-xs text-zinc-400 mt-0.5">Short explanations of why the AI model reached these structured conclusions.</p>
              </div>
            </div>

            {/* Explanation items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-1.5 p-4 rounded-xl bg-zinc-950/40 border border-zinc-850">
                <span className="text-[10px] text-brand-400 font-bold uppercase tracking-wider block">Category Classifier</span>
                <h4 className="text-sm font-bold text-zinc-200">{activeProfile.category}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed mt-1">{activeProfile.analysisExplanation.category}</p>
              </div>

              <div className="space-y-1.5 p-4 rounded-xl bg-zinc-950/40 border border-zinc-850">
                <span className="text-[10px] text-brand-400 font-bold uppercase tracking-wider block">Detected Services</span>
                <h4 className="text-sm font-bold text-zinc-200">{activeProfile.detectedServices.slice(0,3).join(', ')}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed mt-1">{activeProfile.analysisExplanation.services}</p>
              </div>

              <div className="space-y-1.5 p-4 rounded-xl bg-zinc-950/40 border border-zinc-850">
                <span className="text-[10px] text-brand-400 font-bold uppercase tracking-wider block">Content Themes</span>
                <h4 className="text-sm font-bold text-zinc-200">{activeProfile.contentThemes[0]?.theme}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed mt-1">{activeProfile.analysisExplanation.themes}</p>
              </div>

              <div className="space-y-1.5 p-4 rounded-xl bg-zinc-950/40 border border-zinc-850">
                <span className="text-[10px] text-brand-400 font-bold uppercase tracking-wider block">Target Audience Match</span>
                <h4 className="text-sm font-bold text-zinc-200">{activeProfile.targetAudience[0]?.group}</h4>
                <p className="text-xs text-zinc-400 leading-relaxed mt-1">{activeProfile.analysisExplanation.audience}</p>
              </div>

              <div className="space-y-1.5 p-4 rounded-xl bg-zinc-950/40 border border-zinc-850">
                <span className="text-[10px] text-brand-400 font-bold uppercase tracking-wider block">Confidence Reasoning</span>
                <h4 className="text-sm font-bold text-zinc-200">{activeProfile.confidenceScore}% Confidence</h4>
                <p className="text-xs text-zinc-400 leading-relaxed mt-1">{activeProfile.analysisExplanation.confidence}</p>
              </div>

              <div className="space-y-1.5 p-4 rounded-xl bg-zinc-950/40 border border-zinc-850">
                <span className="text-[10px] text-brand-400 font-bold uppercase tracking-wider block">Lead Intent Warmth</span>
                <h4 className="text-sm font-bold text-zinc-200">{activeProfile.leadInterest} Warmth Score</h4>
                <p className="text-xs text-zinc-400 leading-relaxed mt-1">{activeProfile.analysisExplanation.leadInterest}</p>
              </div>

            </div>

          </div>

          {/* Actionable Recommendations Checklist */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-4">
            <div>
              <h2 className="text-sm font-bold text-zinc-200 uppercase tracking-wider">AI Growth Recommendations</h2>
              <p className="text-xs text-zinc-500 mt-1">Recommended business actions based on optimized digital marketing playbooks.</p>
            </div>

            <div className="space-y-3 pt-2">
              {activeProfile.aiRecommendations.map((rec, i) => (
                <div key={i} className="flex gap-3 items-start p-3.5 rounded-xl bg-zinc-950/40 border border-zinc-850">
                  <div className="w-5 h-5 rounded-full bg-brand-500/10 border border-brand-500/30 flex items-center justify-center text-[10px] font-bold text-brand-400 mt-0.5">
                    {i + 1}
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed font-medium">{rec}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {activeTab === 'compare' && (
        <CompareView history={history} />
      )}

      {activeTab === 'api' && (
        <ApiSection activeProfile={activeProfile} />
      )}

      {activeTab === 'history' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-zinc-100">Analysis History Logs</h2>
              <p className="text-xs text-zinc-400 mt-1">Manage and reload past Instagram profiles from local storage.</p>
            </div>
            {history.length > 0 && (
              <span className="text-xs font-semibold text-zinc-500">
                Showing {filteredHistory.length} of {history.length} profiles
              </span>
            )}
          </div>

          {filteredHistory.length > 0 ? (
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-zinc-950/60 border-b border-zinc-800 text-[10px] text-zinc-500 font-bold uppercase tracking-wider">
                      <th className="p-4">Business Profile</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Followers</th>
                      <th className="p-4 text-center">BI Score</th>
                      <th className="p-4 text-center">Lead Interest</th>
                      <th className="p-4">Analyzed At</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-850">
                    {filteredHistory.map((item) => (
                      <tr 
                        key={item.username} 
                        className={`hover:bg-zinc-850/30 transition duration-150 ${
                          activeProfile.username === item.username ? 'bg-brand-500/5' : ''
                        }`}
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img src={item.avatarUrl} alt={item.username} className="w-8 h-8 rounded-lg object-cover border border-zinc-800" />
                            <div>
                              <span className="font-bold text-zinc-200 block">{item.fullName}</span>
                              <span className="text-[10px] text-brand-400">@{item.username}</span>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-zinc-300 font-medium">{item.category}</td>
                        <td className="p-4 text-zinc-300 font-semibold">{item.followersCount.toLocaleString()}</td>
                        <td className="p-4 text-center font-bold text-zinc-200">{item.biScore} / 100</td>
                        <td className="p-4 text-center">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${getLeadColorClass(item.leadInterest)}`}>
                            {item.leadInterest}
                          </span>
                        </td>
                        <td className="p-4 text-zinc-400 text-[11px]">{new Date(item.analyzedAt).toLocaleString()}</td>
                        <td className="p-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                onSelectProfile(item.username);
                                setActiveTab('overview');
                              }}
                              className="px-2.5 py-1 rounded bg-brand-600/10 border border-brand-500/20 text-brand-400 hover:bg-brand-600/20 text-[10px] font-bold transition"
                            >
                              Load
                            </button>
                            <button
                              onClick={() => onDeleteProfile(item.username)}
                              className="p-1 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 transition"
                              title="Delete log"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-xl border border-dashed border-zinc-800 text-center bg-zinc-900/30 space-y-2">
              <span className="text-zinc-650 text-sm font-semibold block">No matching history records found</span>
              <p className="text-xs text-zinc-500">Try searching for another username or analyze a new profile above.</p>
            </div>
          )}
        </div>
      )}

    </main>
  );
};
export default Dashboard;
