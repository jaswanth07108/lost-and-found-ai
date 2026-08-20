import React from 'react';
import { Search, HeartHandshake, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-12 py-6 border-t border-slate-800 text-xs text-slate-400 bg-slate-900/40">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        
        <div className="flex items-center space-x-2 text-slate-400">
          <Search className="w-4 h-4 text-blue-400" />
          <span>
            <strong>Lost & Found AI</strong> • Built for <strong>OOSC 4.0 Hackathon</strong> (GDG IIIT Allahabad)
          </span>
        </div>

        <div className="flex items-center space-x-4 text-[11px] text-slate-500">
          <span>MIT Open Source License</span>
          <span>•</span>
          <span>College Campus Compatible</span>
          <span>•</span>
          <span>Privacy & Security Verified</span>
        </div>

      </div>
    </footer>
  );
}
