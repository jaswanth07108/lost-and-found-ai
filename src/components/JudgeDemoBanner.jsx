import React from 'react';
import { Sparkles, CheckCircle2, RotateCcw, Cpu, ArrowRight } from 'lucide-react';

export default function JudgeDemoBanner({ currentStep, totalSteps, stepText, onReset, isSimulating }) {
  if (!isSimulating && currentStep === 0) return null;

  const progress = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="bg-gradient-to-r from-slate-900 via-blue-950/50 to-slate-900 border-b border-blue-500/30 px-4 py-3 shadow-xl">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Step Info */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center">
            {progress === 100 ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            ) : (
              <Cpu className="w-5 h-5 text-blue-400 animate-pulse" />
            )}
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded">
                JUDGE DEMO MODE • STEP {currentStep} OF {totalSteps}
              </span>
              <span className="text-xs text-blue-200/80 font-mono">({progress}% Complete)</span>
            </div>
            <p className="text-xs font-semibold text-slate-100 mt-0.5">
              {stepText}
            </p>
          </div>
        </div>

        {/* Timeline Pills */}
        <div className="hidden lg:flex items-center space-x-2">
          {[
            { step: 1, label: 'Report Lost Item' },
            { step: 2, label: 'AI Scan (96% Match)' },
            { step: 3, label: 'Security Check' },
            { step: 4, label: 'Item Recovered 🎉' }
          ].map((s, idx) => (
            <React.Fragment key={s.step}>
              <div
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-all ${
                  currentStep >= s.step
                    ? 'bg-blue-500/20 text-blue-300 border-blue-500/40 font-semibold'
                    : 'bg-slate-800/40 text-slate-500 border-slate-700/40'
                }`}
              >
                {s.step}. {s.label}
              </div>
              {idx < 3 && <ArrowRight className="w-3 h-3 text-slate-600" />}
            </React.Fragment>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <button
            onClick={onReset}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>RESET DEMO</span>
          </button>
        </div>

      </div>
    </div>
  );
}
