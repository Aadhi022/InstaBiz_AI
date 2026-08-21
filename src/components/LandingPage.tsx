import React, { useState } from 'react';
import { Search, TrendingUp, Users, Target, ShieldCheck } from 'lucide-react';

// Custom inline SVG for Instagram icon to avoid lucide version mismatches
const Instagram = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

interface LandingPageProps {
  onAnalyze: (username: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onAnalyze }) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError('Please enter a username or Instagram URL');
      return;
    }

    onAnalyze(trimmed);
  };

  const handleDemoClick = (demoUsername: string) => {
    onAnalyze(demoUsername);
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-zinc-950">
      {/* Background Glows */}
      <div className="absolute top-[-10%] left-[-20%] w-[60%] h-[60%] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-20%] w-[60%] h-[60%] rounded-full bg-brand-500/10 blur-[120px] pointer-events-none" />
      
      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] pointer-events-none" />

      {/* Main Section */}
      <div className="flex-1 flex flex-col justify-center items-center px-4 py-16 relative z-10">
        <div className="max-w-3xl w-full text-center space-y-8">
          
          {/* Logo badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold tracking-wider uppercase animate-pulse">
            <Instagram className="w-3.5 h-3.5" />
            AI Profile Scraper & Intelligence
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-100 leading-none">
              InstaBiz <span className="bg-gradient-to-r from-brand-400 to-indigo-400 bg-clip-text text-transparent">AI Analyzer</span>
            </h1>
            <p className="text-zinc-400 text-base md:text-lg max-w-xl mx-auto font-medium">
              Transform public Instagram profiles into structured business intelligence, target audience reports, and automated lead scores in seconds.
            </p>
          </div>

          {/* Input Box */}
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto relative group">
            <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 opacity-30 blur-md group-hover:opacity-50 transition duration-300" />
            <div className="relative flex items-center bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden shadow-xl p-1">
              <div className="pl-3 text-zinc-500 flex items-center justify-center">
                <Instagram className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (error) setError('');
                }}
                placeholder="instagram.com/username or @username"
                className="w-full bg-transparent border-0 px-3 py-3 text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                className="bg-brand-600 hover:bg-brand-500 active:scale-95 text-white text-sm font-semibold px-6 py-2.5 rounded-lg flex items-center gap-2 transition duration-200 shadow-md shadow-brand-500/20"
              >
                <Search className="w-4 h-4" />
                Analyze
              </button>
            </div>
            {error && (
              <p className="text-rose-400 text-xs text-left mt-2 pl-2 font-medium">
                {error}
              </p>
            )}
          </form>

          {/* Try Demo Section */}
          <div className="space-y-4 pt-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Or quick test with live demo profiles
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              
              {/* Card 1: Marketing Agency */}
              <button
                type="button"
                onClick={() => handleDemoClick('boostmedia')}
                className="group text-left p-4 rounded-xl border border-zinc-800/80 bg-zinc-900/60 hover:bg-zinc-900 hover:border-brand-500/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.05)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-full blur-xl group-hover:bg-brand-500/10 transition-colors" />
                <div className="flex flex-col h-full justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-brand-400">@boostmedia</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        B2B
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-zinc-200 mt-2">Marketing Agency</h3>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">SEO, performance ads, and digital branding solutions.</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 border-t border-zinc-800/80 pt-2">
                    <span>24.5k followers</span>
                    <span className="font-semibold text-emerald-400">High Lead</span>
                  </div>
                </div>
              </button>

              {/* Card 2: Coffee Brand */}
              <button
                type="button"
                onClick={() => handleDemoClick('coffeecult')}
                className="group text-left p-4 rounded-xl border border-zinc-800/80 bg-zinc-900/60 hover:bg-zinc-900 hover:border-brand-500/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.05)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-full blur-xl group-hover:bg-brand-500/10 transition-colors" />
                <div className="flex flex-col h-full justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-brand-400">@coffeecult</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        B2C
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-zinc-200 mt-2">Coffee Roastery</h3>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">Direct-to-consumer coffee subscriptions and beans.</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 border-t border-zinc-800/80 pt-2">
                    <span>58.2k followers</span>
                    <span className="font-semibold text-amber-400">Med Lead</span>
                  </div>
                </div>
              </button>

              {/* Card 3: Fitness Studio */}
              <button
                type="button"
                onClick={() => handleDemoClick('pulsefit')}
                className="group text-left p-4 rounded-xl border border-zinc-800/80 bg-zinc-900/60 hover:bg-zinc-900 hover:border-brand-500/40 hover:shadow-[0_0_15px_rgba(139,92,246,0.05)] transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-full blur-xl group-hover:bg-brand-500/10 transition-colors" />
                <div className="flex flex-col h-full justify-between space-y-3">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-brand-400">@pulsefit</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        B2C
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-zinc-200 mt-2">Fitness Studio</h3>
                    <p className="text-xs text-zinc-400 mt-1 line-clamp-2">Boutique HIIT classes, gym apparel and training.</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-zinc-500 border-t border-zinc-800/80 pt-2">
                    <span>12.4k followers</span>
                    <span className="font-semibold text-emerald-400">High Lead</span>
                  </div>
                </div>
              </button>

            </div>
          </div>

        </div>
      </div>

      {/* Feature Grid */}
      <div className="bg-zinc-900/40 border-t border-zinc-900 py-12 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center border border-brand-500/20 mb-2">
                <TrendingUp className="w-5 h-5 text-brand-400" />
              </div>
              <h4 className="text-sm font-bold text-zinc-200">Business Intelligence Score</h4>
              <p className="text-xs text-zinc-400">Proprietary score rating brand consistency, CTA density, and funnel completeness.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center border border-brand-500/20 mb-2">
                <Users className="w-5 h-5 text-brand-400" />
              </div>
              <h4 className="text-sm font-bold text-zinc-200">Lead Score Predictor</h4>
              <p className="text-xs text-zinc-400">Evaluates business warmth, location accessibility, and direct email lead pathways.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center border border-brand-500/20 mb-2">
                <Target className="w-5 h-5 text-brand-400" />
              </div>
              <h4 className="text-sm font-bold text-zinc-200">Target Audience Match</h4>
              <p className="text-xs text-zinc-400">Heuristically extracts demographic and industry groups engaging with content.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center border border-brand-500/20 mb-2">
                <ShieldCheck className="w-5 h-5 text-brand-400" />
              </div>
              <h4 className="text-sm font-bold text-zinc-200">Actionable AI Steps</h4>
              <p className="text-xs text-zinc-400">Recommends customized content updates, link optimization guidelines, and sales outreach.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-6 border-t border-zinc-900 text-center text-xs text-zinc-500 relative z-10">
        <p>&copy; {new Date().getFullYear()} InstaBiz AI Analyzer. All Rights Reserved. Built for high-efficiency sales outreach.</p>
      </footer>
    </div>
  );
};
export default LandingPage;
