import React from 'react';
import { Terminal, Copy, Download, Database } from 'lucide-react';
import { useToast } from './Toast';
import type { InstagramProfile } from '../services/instagramEngine';

interface ApiSectionProps {
  activeProfile: InstagramProfile | null;
}

export const ApiSection: React.FC<ApiSectionProps> = ({ activeProfile }) => {
  const { showToast } = useToast();

  const requestBody = `{
  "profile_url": "https://www.instagram.com/${activeProfile?.username || 'boostmedia'}",
  "enrich_lead_data": true,
  "depth": "deep"
}`;

  const responseBody = `{
  "status": "success",
  "data": {
    "profile": {
      "username": "${activeProfile?.username || 'boostmedia'}",
      "fullName": "${activeProfile?.fullName || 'BoostMedia Agency'}",
      "bio": "${activeProfile?.bio || 'We scale brands. 📈 | Social Media & Performance Marketing'}",
      "category": "${activeProfile?.category || 'Digital Marketing Agency'}",
      "followers": ${activeProfile?.followersCount || 24500},
      "following": ${activeProfile?.followingCount || 820},
      "posts": ${activeProfile?.postsCount || 342}
    },
    "lead_intelligence": {
      "business_type": "${activeProfile?.businessType || 'B2B'}",
      "bi_score": ${activeProfile?.biScore || 88},
      "confidence": ${activeProfile?.confidenceScore || 94},
      "lead_interest_warmth": "${activeProfile?.leadInterest || 'High'}",
      "recommended_outreach_action": "${activeProfile?.recommendedAction || 'Outbound reach. Propose content audit.'}"
    },
    "semantic_extractions": {
      "detected_services": ${JSON.stringify(activeProfile?.detectedServices || ['SEO Optimization', 'Social Media Management', 'Paid Performance Ads'])},
      "content_themes": ${JSON.stringify(activeProfile?.contentThemes || [{ theme: 'Marketing Education & Tips', percentage: 40 }])},
      "target_audience": ${JSON.stringify(activeProfile?.targetAudience || [{ group: 'Small Business Owners', percentage: 45 }])}
    },
    "recommendations": ${JSON.stringify(activeProfile?.aiRecommendations || ['Implement video case studies on Reels.'])}
  },
  "metadata": {
    "scraped_at": "${activeProfile?.analyzedAt || new Date().toISOString()}",
    "api_version": "v1.2.0"
  }
}`;

  const handleCopyRequest = () => {
    navigator.clipboard.writeText(requestBody);
    showToast('API Request body copied to clipboard!');
  };

  const handleCopyResponse = () => {
    navigator.clipboard.writeText(responseBody);
    showToast('Sample API Response JSON copied to clipboard!');
  };

  const handleDownloadResponse = () => {
    const blob = new Blob([responseBody], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `instabiz_api_response_${activeProfile?.username || 'profile'}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('API response JSON downloaded successfully!');
  };

  const handlePushToCrm = () => {
    showToast('Pushing payload to webhook CRM integration...');
    setTimeout(() => {
      showToast('Lead successfully created in CRM Hubspot system!', 'success');
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-zinc-100 flex items-center gap-2">
          <Terminal className="w-5 h-5 text-brand-400" />
          Developer API & Integration Workspace
        </h2>
        <p className="text-xs text-zinc-400 mt-1">Connect your CRM pipeline or automated outreach tools with our developer endpoints.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Endpoint & Request Panel */}
        <div className="space-y-4 flex flex-col">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">Endpoint Spec</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500/10 text-brand-400 border border-brand-500/20">POST</span>
              </div>
              
              <div className="flex items-center gap-2 p-2.5 rounded-lg bg-zinc-950 border border-zinc-850 font-mono text-xs text-zinc-300">
                <span className="text-brand-400">POST</span>
                <span className="text-zinc-500">/api/analyze-profile</span>
              </div>

              {/* Request Headers */}
              <div className="space-y-1.5 pt-2">
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Required Headers</span>
                <div className="bg-zinc-950 rounded-lg p-3 font-mono text-[11px] text-zinc-400 border border-zinc-850 space-y-1">
                  <div>Content-Type: <span className="text-brand-400">application/json</span></div>
                  <div>Authorization: <span className="text-indigo-400">Bearer &lt;YOUR_API_KEY&gt;</span></div>
                </div>
              </div>

              {/* Request Body Code */}
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block">Request Body Payload</span>
                  <button onClick={handleCopyRequest} className="p-1 rounded text-zinc-500 hover:text-zinc-300 hover:bg-zinc-800 transition duration-150">
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                <pre className="bg-zinc-950 rounded-lg p-3 font-mono text-[11px] text-zinc-300 border border-zinc-850 overflow-x-auto">
                  {requestBody}
                </pre>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-800/60 flex items-center justify-between">
              <span className="text-[11px] text-zinc-500">Includes full B2B classification parameters.</span>
              <button
                onClick={handleCopyRequest}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 text-xs font-semibold transition"
              >
                Copy Headers & Body
              </button>
            </div>
          </div>
        </div>

        {/* Structured JSON Response Panel */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider">JSON API Response</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">200 OK</span>
            </div>

            <div className="relative">
              <pre className="bg-zinc-950 rounded-lg p-4 font-mono text-[10px] text-zinc-300 border border-zinc-850 max-h-[350px] overflow-y-auto overflow-x-auto leading-relaxed">
                {responseBody}
              </pre>
              
              <div className="absolute top-2 right-2 flex items-center gap-1.5">
                <button
                  onClick={handleCopyResponse}
                  className="p-1.5 bg-zinc-900 rounded-lg border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 shadow-md transition"
                  title="Copy JSON Payload"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleDownloadResponse}
                  className="p-1.5 bg-zinc-900 rounded-lg border border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 shadow-md transition"
                  title="Download JSON file"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-zinc-800/60 flex flex-wrap gap-3 items-center justify-between">
            <span className="text-[11px] text-zinc-500">Live dynamic schema generated for @{activeProfile?.username || 'boostmedia'}</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePushToCrm}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-600/20 active:scale-95 text-xs font-semibold transition"
              >
                <Database className="w-3.5 h-3.5" />
                Trigger CRM Webhook
              </button>
              <button
                onClick={handleDownloadResponse}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 active:scale-95 text-white text-xs font-semibold transition shadow-md shadow-brand-500/10"
              >
                <Download className="w-3.5 h-3.5" />
                Download JSON
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
export default ApiSection;
