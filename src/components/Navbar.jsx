import React from 'react';
import { Search, PlusCircle, Sparkles, CheckCircle2, Play, HeartHandshake, ShieldCheck, Grid } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenReportModal, onTriggerJudgeDemo, isSimulating, totalItems, recoveredCount }) {
  return (
    <header className="sticky top-0 z-40 bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/20">
              <Search className="w-5 h-5 text-white" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </span>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-blue-400 bg-clip-text text-transparent">
                  Lost & Found AI
                </h1>
                <span className="px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
                  Campus FOSS
                </span>
              </div>
              <p className="text-xs text-slate-400 hidden sm:block">
                1-Photo Item Match & Recovery • IIIT Allahabad & Public Campuses
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('feed')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'feed'
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-sm font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Browse All Items ({totalItems})</span>
            </button>

            <button
              onClick={() => setActiveTab('recovered')}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'recovered'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-sm font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Recovered ({recoveredCount})</span>
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center space-x-3">
            
            {/* 1-Click Judge Simulation CTA */}
            <button
              onClick={onTriggerJudgeDemo}
              disabled={isSimulating}
              className={`relative group inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white transition-all shadow-md ${
                isSimulating
                  ? 'bg-amber-600/80 cursor-wait animate-pulse'
                  : 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-amber-500/20'
              }`}
              title="Runs a 30-second live match demo for hackathon judges"
            >
              <Play className={`w-3.5 h-3.5 fill-current ${isSimulating ? 'animate-spin' : ''}`} />
              <span>{isSimulating ? 'MATCHING ITEM...' : 'RUN JUDGE SIMULATION'}</span>
              <span className="hidden lg:inline-block px-1.5 py-0.5 text-[9px] bg-black/20 rounded text-amber-100 font-mono">
                30s
              </span>
            </button>

            {/* Report Item CTA */}
            <button
              onClick={onOpenReportModal}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 transition-all shadow-lg shadow-blue-600/20"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">REPORT LOST / FOUND</span>
              <span className="sm:hidden">REPORT</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
