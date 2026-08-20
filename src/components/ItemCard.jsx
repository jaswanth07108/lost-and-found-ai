import React from 'react';
import { MapPin, Clock, ThumbsUp, Eye, CheckCircle2, Headphones, CreditCard, Key, BookOpen, Briefcase, Watch, Sparkles, Phone, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '../services/aiMatchEngine';

export default function ItemCard({ item, onUpvote, onOpenClaim, onFindMatch }) {
  const categoryInfo = CATEGORIES[item.categoryKey] || { label: item.categoryName, icon: 'Headphones', color: 'blue' };

  const getCategoryIcon = (key) => {
    switch (key) {
      case 'ELECTRONICS': return <Headphones className="w-3.5 h-3.5" />;
      case 'ID_CARDS': return <CreditCard className="w-3.5 h-3.5" />;
      case 'KEYS': return <Key className="w-3.5 h-3.5" />;
      case 'BOOKS': return <BookOpen className="w-3.5 h-3.5" />;
      case 'VALUABLES': return <Briefcase className="w-3.5 h-3.5" />;
      default: return <Watch className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800 hover:border-blue-500/40 transition-all shadow-xl overflow-hidden flex flex-col group">
      
      {/* Image Thumbnail */}
      <div className="relative h-44 w-full bg-slate-950 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
        />
        
        {/* Type Badge Overlay (FOUND / LOST / RECOVERED) */}
        <div className="absolute top-3 left-3 flex items-center space-x-2">
          {item.status === 'RECOVERED' ? (
            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase bg-emerald-500 text-white rounded-lg shadow-md flex items-center space-x-1">
              <CheckCircle2 className="w-3 h-3" />
              <span>RECOVERED</span>
            </span>
          ) : item.type === 'FOUND' ? (
            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase bg-cyan-500 text-slate-950 rounded-lg shadow-md">
              FOUND ITEM
            </span>
          ) : (
            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase bg-rose-500 text-white rounded-lg shadow-md">
              LOST ITEM
            </span>
          )}
        </div>

        {/* Category Pill Overlay */}
        <div className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/80 text-[11px] font-medium text-slate-200 flex items-center space-x-1.5 shadow">
          {getCategoryIcon(item.categoryKey)}
          <span>{item.categoryName.split(' ')[0]}</span>
        </div>

      </div>

      {/* Card Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        
        <div>
          <h3 className="text-sm font-bold text-slate-100 group-hover:text-blue-400 transition-colors line-clamp-1">
            {item.title}
          </h3>
          <p className="text-xs text-slate-400 mt-1.5 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Location & Time Meta */}
        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-2.5">
          <div className="flex items-center space-x-1 text-blue-400 font-medium">
            <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="truncate max-w-[170px]">{item.location}</span>
          </div>

          <div className="flex items-center space-x-3 text-[11px]">
            <button
              onClick={() => onUpvote(item.id)}
              className="flex items-center space-x-1 text-purple-400 hover:text-purple-300 transition"
              title="Upvote item visibility"
            >
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>{item.upvotes}</span>
            </button>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-1">
          {item.status === 'RECOVERED' ? (
            <div className="w-full py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center text-xs font-bold text-emerald-400 flex items-center justify-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>SAFELY RETURNED TO OWNER</span>
            </div>
          ) : item.type === 'FOUND' ? (
            <button
              onClick={() => onOpenClaim(item)}
              className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-md shadow-blue-500/20 transition"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>CLAIM THIS ITEM</span>
            </button>
          ) : (
            <button
              onClick={() => onFindMatch(item)}
              className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-md shadow-purple-500/20 transition"
            >
              <Sparkles className="w-4 h-4" />
              <span>SCAN FOUND ITEMS WITH AI</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
