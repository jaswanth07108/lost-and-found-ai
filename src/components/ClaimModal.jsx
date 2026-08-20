import React, { useState } from 'react';
import { X, ShieldCheck, Phone, MessageSquare, CheckCircle2, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ClaimModal({ item, onClose, onMarkRecovered }) {
  const [userAnswer, setUserAnswer] = useState('');
  const [isVerified, setIsVerified] = useState(false);

  if (!item) return null;

  const handleVerify = (e) => {
    e.preventDefault();
    setIsVerified(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
  };

  const handleCompleteRecovery = () => {
    onMarkRecovered(item.id);
    onClose();
    confetti({ particleCount: 100, spread: 90, origin: { y: 0.6 } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#0F172A] rounded-2xl border border-blue-500/40 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Claim & Verify Ownership</h2>
              <p className="text-xs text-slate-400">Item: {item.title}</p>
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
        <div className="p-6 space-y-4">
          
          {/* Security Question Box */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center space-x-2 text-xs font-semibold text-blue-400">
              <Lock className="w-3.5 h-3.5" />
              <span>Finder Security Verification Question</span>
            </div>
            <p className="text-xs text-slate-200 font-medium">
              "{item.securityQuestion}"
            </p>
          </div>

          {!isVerified ? (
            <form onSubmit={handleVerify} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Your Answer / Identification Detail</label>
                <input
                  type="text"
                  required
                  value={userAnswer}
                  onChange={(e) => setUserAnswer(e.target.value)}
                  placeholder="Type your answer to prove ownership..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-lg shadow-blue-500/20 transition"
              >
                VERIFY OWNERSHIP & REVEAL CONTACT
              </button>
            </form>
          ) : (
            <div className="space-y-4 animate-in fade-in duration-200">
              
              <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 space-y-2">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Ownership Verified! Finder Contact Details Revealed</span>
                </div>
                <div className="text-xs text-slate-300 space-y-1 pt-1">
                  <div>Finder Name: <strong className="text-white">{item.contactName}</strong></div>
                  <div>Location Held: <strong className="text-blue-300">{item.location}</strong></div>
                  <div>Phone Number: <strong className="text-emerald-300">{item.contactPhone}</strong></div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <a
                  href={`tel:${item.contactPhone}`}
                  className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>CALL FINDER</span>
                </a>

                <button
                  onClick={handleCompleteRecovery}
                  className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-lg shadow-emerald-500/20 transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>MARK RECOVERED</span>
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
