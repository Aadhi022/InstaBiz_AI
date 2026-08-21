import React, { useState, useEffect } from 'react';
import { GitCompare, Sparkles } from 'lucide-react';
import type { InstagramProfile } from '../services/instagramEngine';
import { useToast } from './Toast';

interface CompareViewProps {
  history: InstagramProfile[];
}

export const CompareView: React.FC<CompareViewProps> = ({ history }) => {
  const [profile1, setProfile1] = useState<InstagramProfile | null>(null);
  const [profile2, setProfile2] = useState<InstagramProfile | null>(null);
  const { showToast } = useToast();

  // Auto-initialize with first two profiles in history if available
  useEffect(() => {
    if (history.length > 0 && !profile1) {
      setProfile1(history[0]);
    }
    if (history.length > 1 && !profile2) {
      setProfile2(history[1]);
    }
  }, [history, profile1, profile2]);

  const handleCopyComparison = () => {
    if (!profile1 || !profile2) return;
    const comparisonData = {
      profile_1: {
        username: profile1.username,
        bi_score: profile1.biScore,
        followers: profile1.followersCount,
        lead_interest: profile1.leadInterest,
        business_type: profile1.businessType
      },
      profile_2: {
        username: profile2.username,
        bi_score: profile2.biScore,
        followers: profile2.followersCount,
        lead_interest: profile2.leadInterest,
        business_type: profile2.businessType
      },
      comparison_timestamp: new Date().toISOString()
    };
    navigator.clipboard.writeText(JSON.stringify(comparisonData, null, 2));
    showToast('Comparison details copied to clipboard!');
  };

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-400';
    if (score >= 70) return 'text-amber-400';
    return 'text-zinc-400';
  };

  const getLeadBadge = (level: 'High' | 'Medium' | 'Low') => {
    const maps = {
      High: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
      Low: 'bg-zinc-800 text-zinc-400 border-zinc-700'
    };
    return (
      <span className={`px-2.5 py-1 rounded-md text-xs font-bold border ${maps[level]}`}>
        {level} Interest
      </span>
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Description header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-brand-400" />
            Profile Comparison Workspace
          </h2>
          <p className="text-xs text-zinc-400 mt-1">Select and analyze two Instagram business profiles side-by-side.</p>
        </div>
        
        {profile1 && profile2 && (
          <button
            onClick={handleCopyComparison}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400 hover:bg-brand-500/20 active:scale-95 text-xs font-semibold transition duration-150"
          >
            Copy Comparison JSON
          </button>
        )}
      </div>

      {/* Selectors and layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Profile 1 Card selector */}
        <div className="bg-zinc-900 border border-zinc-800/80 rounded-xl p-5 space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Compare Profile A</label>
            <select
              value={profile1?.username || ''}
              onChange={(e) => setProfile1(history.find(p => p.username === e.target.value) || null)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-semibold text-zinc-300 focus:outline-none focus:border-brand-500/50"
            >
              <option value="" disabled>Select profile</option>
              {history.map(p => (
                <option key={p.username} value={p.username} disabled={profile2?.username === p.username}>
                  @{p.username} ({p.category})
                </option>
              ))}
            </select>
          </div>

          {profile1 ? (
            <div className="space-y-4 pt-3 border-t border-zinc-800/60">
              <div className="flex items-center gap-3">
                <img src={profile1.avatarUrl} alt={profile1.username} className="w-12 h-12 rounded-xl object-cover border border-zinc-800" />
                <div>
                  <h3 className="text-sm font-bold text-zinc-200">{profile1.fullName}</h3>
                  <span className="text-xs text-brand-400">@{profile1.username}</span>
                </div>
              </div>
              <p className="text-xs text-zinc-400 italic line-clamp-2">"{profile1.bio}"</p>
            </div>
          ) : (
            <div className="h-24 flex items-center justify-center border border-dashed border-zinc-850 rounded-xl">
              <span className="text-xs text-zinc-650">Select profile A above</span>
            </div>
          )}
        </div>

        {/* Profile 2 Card selector */}
        <div className="bg-zinc-900 border border-zinc-800/80 rounded-xl p-5 space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Compare Profile B</label>
            <select
              value={profile2?.username || ''}
              onChange={(e) => setProfile2(history.find(p => p.username === e.target.value) || null)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-xs font-semibold text-zinc-300 focus:outline-none focus:border-brand-500/50"
            >
              <option value="" disabled>Select profile</option>
              {history.map(p => (
                <option key={p.username} value={p.username} disabled={profile1?.username === p.username}>
                  @{p.username} ({p.category})
                </option>
              ))}
            </select>
          </div>

          {profile2 ? (
            <div className="space-y-4 pt-3 border-t border-zinc-800/60">
              <div className="flex items-center gap-3">
                <img src={profile2.avatarUrl} alt={profile2.username} className="w-12 h-12 rounded-xl object-cover border border-zinc-800" />
                <div>
                  <h3 className="text-sm font-bold text-zinc-200">{profile2.fullName}</h3>
                  <span className="text-xs text-brand-400">@{profile2.username}</span>
                </div>
              </div>
              <p className="text-xs text-zinc-400 italic line-clamp-2">"{profile2.bio}"</p>
            </div>
          ) : (
            <div className="h-24 flex items-center justify-center border border-dashed border-zinc-850 rounded-xl">
              <span className="text-xs text-zinc-650">Select profile B above</span>
            </div>
          )}
        </div>

      </div>

      {/* Comparison Grid Details */}
      {profile1 && profile2 && (
        <div className="bg-zinc-900 border border-zinc-850 rounded-xl overflow-hidden shadow-lg">
          <div className="grid grid-cols-3 bg-zinc-950/60 border-b border-zinc-800 text-[10px] text-zinc-500 font-bold uppercase tracking-wider p-4">
            <div>Comparison Metric</div>
            <div className="text-center text-brand-400">@{profile1.username}</div>
            <div className="text-center text-indigo-400">@{profile2.username}</div>
          </div>

          <div className="divide-y divide-zinc-800/60 text-xs">
            
            {/* Category */}
            <div className="grid grid-cols-3 p-4 items-center">
              <div className="font-semibold text-zinc-400">Category</div>
              <div className="text-center text-zinc-200">{profile1.category}</div>
              <div className="text-center text-zinc-200">{profile2.category}</div>
            </div>

            {/* Followers */}
            <div className="grid grid-cols-3 p-4 items-center">
              <div className="font-semibold text-zinc-400">Followers</div>
              <div className="text-center font-bold text-zinc-100">{profile1.followersCount.toLocaleString()}</div>
              <div className="text-center font-bold text-zinc-100">{profile2.followersCount.toLocaleString()}</div>
            </div>

            {/* Posts */}
            <div className="grid grid-cols-3 p-4 items-center">
              <div className="font-semibold text-zinc-400">Posts Count</div>
              <div className="text-center text-zinc-200">{profile1.postsCount}</div>
              <div className="text-center text-zinc-200">{profile2.postsCount}</div>
            </div>

            {/* Business Type */}
            <div className="grid grid-cols-3 p-4 items-center">
              <div className="font-semibold text-zinc-400">Business Archetype</div>
              <div className="text-center font-semibold text-zinc-200">{profile1.businessType}</div>
              <div className="text-center font-semibold text-zinc-200">{profile2.businessType}</div>
            </div>

            {/* BI Score */}
            <div className="grid grid-cols-3 p-4 items-center">
              <div className="font-semibold text-zinc-400">Business Intelligence Score</div>
              <div className={`text-center font-bold ${getScoreColor(profile1.biScore)}`}>
                {profile1.biScore} / 100
              </div>
              <div className={`text-center font-bold ${getScoreColor(profile2.biScore)}`}>
                {profile2.biScore} / 100
              </div>
            </div>

            {/* AI Confidence */}
            <div className="grid grid-cols-3 p-4 items-center">
              <div className="font-semibold text-zinc-400">AI Confidence Score</div>
              <div className="text-center text-zinc-200">{profile1.confidenceScore}%</div>
              <div className="text-center text-zinc-200">{profile2.confidenceScore}%</div>
            </div>

            {/* Lead Interest */}
            <div className="grid grid-cols-3 p-4 items-center">
              <div className="font-semibold text-zinc-400">Lead Warmth & Score</div>
              <div className="flex justify-center">{getLeadBadge(profile1.leadInterest)}</div>
              <div className="flex justify-center">{getLeadBadge(profile2.leadInterest)}</div>
            </div>

            {/* Services Detected */}
            <div className="grid grid-cols-3 p-4 items-start">
              <div className="font-semibold text-zinc-400">Detected Offerings</div>
              <div className="px-3 flex flex-wrap gap-1 justify-center">
                {profile1.detectedServices.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-zinc-800 text-zinc-300 border border-zinc-700">
                    {s}
                  </span>
                ))}
              </div>
              <div className="px-3 flex flex-wrap gap-1 justify-center">
                {profile2.detectedServices.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded text-[10px] bg-zinc-800 text-zinc-300 border border-zinc-700">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Recommended Action */}
            <div className="grid grid-cols-3 p-4 items-start">
              <div className="font-semibold text-zinc-400 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-zinc-400" />
                Recommended Outreach
              </div>
              <div className="text-center text-[11px] leading-relaxed text-zinc-300 px-2">{profile1.recommendedAction}</div>
              <div className="text-center text-[11px] leading-relaxed text-zinc-300 px-2">{profile2.recommendedAction}</div>
            </div>

          </div>
        </div>
      )}

      {history.length < 2 && (
        <div className="p-6 rounded-xl border border-dashed border-zinc-800 text-center bg-zinc-900/30">
          <p className="text-sm text-zinc-400">To compare profiles, please analyze at least two profiles first.</p>
        </div>
      )}

    </div>
  );
};
export default CompareView;
