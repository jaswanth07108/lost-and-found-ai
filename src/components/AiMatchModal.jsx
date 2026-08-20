import React from 'react';
import { X, Sparkles, CheckCircle2, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';
import { matchItemWithFoundList } from '../services/aiMatchEngine';

export default function AiMatchModal({ targetLostItem, foundItemsList, onClose, onSelectMatch }) {
  if (!targetLostItem) return null;

  const matches = matchItemWithFoundList(
    targetLostItem.title,
    targetLostItem.categoryKey,
    targetLostItem.location,
    foundItemsList
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0F172A] rounded-2xl border border-purple-500/40 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">AI Found Item Scanner</h2>
              <p className="text-xs text-slate-400">Searching matches for: <span className="text-purple-300 font-semibold">{targetLostItem.title}</span></p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          
          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>Scan Results ({matches.length} Candidates Found)</span>
            <span className="text-purple-400 font-mono">Algorithm: Multimodal Semantic Vector</span>
          </div>

          <div className="space-y-3">
            {matches.map(({ item, confidenceScore, matchedReasons }) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-purple-500/40 transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-center space-x-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-lg object-cover flex-shrink-0 border border-slate-800"
                  />
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-xs font-bold text-slate-100 group-hover:text-purple-300 transition">
                        {item.title}
                      </h4>
                      <span className={`px-2 py-0.5 text-[10px] font-extrabold rounded ${
                        confidenceScore >= 80 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                        confidenceScore >= 50 ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                        'bg-slate-800 text-slate-400'
                      }`}>
                        {confidenceScore}% MATCH
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">{item.description}</p>
                    
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {matchedReasons.map((r, idx) => (
                        <span key={idx} className="px-1.5 py-0.5 text-[9px] bg-slate-800 text-slate-400 rounded">
                          ✓ {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onSelectMatch(item);
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-bold text-white bg-purple-600 hover:bg-purple-500 transition shadow flex items-center justify-center space-x-1"
                >
                  <span>CLAIM MATCH</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
