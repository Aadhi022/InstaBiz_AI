import React from 'react';
import { Loader2, CheckCircle2, Circle } from 'lucide-react';

interface PipelineLoaderProps {
  active: boolean;
  step: number;
  username: string;
}

export const PipelineLoader: React.FC<PipelineLoaderProps> = ({ active, step, username }) => {
  if (!active) return null;

  const steps = [
    { id: 1, label: 'Validating URL', description: 'Checking profile syntax and accessibility' },
    { id: 2, label: 'Extracting public data', description: 'Scraping bio, followers count, and post metadata' },
    { id: 3, label: 'Processing content', description: 'Analyzing recent caption tokens and images' },
    { id: 4, label: 'AI analysis', description: 'Detecting services, content themes, and target audience' },
    { id: 5, label: 'Generating insights', description: 'Calculating BI metrics and recommendations' },
  ];

  // Calculate overall percentage
  const progressPercentage = Math.min((step / steps.length) * 100, 100);

  return (
    <div className="fixed inset-0 bg-zinc-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl max-w-lg w-full p-8 shadow-2xl relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl" />

        <div className="flex flex-col items-center mb-8 relative">
          <div className="relative">
            <div className="w-16 h-16 rounded-full bg-brand-500/10 flex items-center justify-center border border-brand-500/30 mb-4 animate-pulse">
              <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
            </div>
            <div className="absolute -inset-1 rounded-full bg-brand-500/20 blur-md -z-10 animate-pulse" />
          </div>
          <h3 className="text-xl font-bold text-zinc-100">Analyzing Profile</h3>
          <p className="text-sm text-brand-400 font-semibold mt-1">@{username}</p>
        </div>

        {/* Custom Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-zinc-400 mb-2 font-medium">
            <span>Overall Progress</span>
            <span className="text-brand-400">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-brand-600 to-brand-400 transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Steps Pipeline */}
        <div className="space-y-4">
          {steps.map((item) => {
            const isCompleted = step > item.id;
            const isActive = step === item.id;
            
            return (
              <div 
                key={item.id} 
                className={`flex gap-4 items-start p-3 rounded-xl border transition-all duration-300 ${
                  isActive 
                    ? 'bg-brand-500/5 border-brand-500/20 shadow-[0_0_15px_rgba(139,92,246,0.05)]' 
                    : isCompleted 
                      ? 'border-zinc-800/40 opacity-80' 
                      : 'border-transparent opacity-40'
                }`}
              >
                <div className="mt-0.5 flex-shrink-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-500/10" />
                  ) : isActive ? (
                    <Loader2 className="w-5 h-5 text-brand-500 animate-spin" />
                  ) : (
                    <Circle className="w-5 h-5 text-zinc-600" />
                  )}
                </div>
                <div>
                  <h4 className={`text-sm font-semibold ${
                    isActive ? 'text-brand-400' : isCompleted ? 'text-zinc-300' : 'text-zinc-500'
                  }`}>
                    {item.label}
                  </h4>
                  <p className="text-xs text-zinc-400 mt-0.5">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default PipelineLoader;
