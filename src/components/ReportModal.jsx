import React, { useState } from 'react';
import { X, Sparkles, Upload, MapPin, Tag, PlusCircle, Check } from 'lucide-react';
import { CATEGORIES } from '../services/aiMatchEngine';

export default function ReportModal({ isOpen, onClose, onSubmitItem }) {
  const [reportType, setReportType] = useState('FOUND'); // 'FOUND' or 'LOST'
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryKey, setCategoryKey] = useState('ELECTRONICS');
  const [location, setLocation] = useState('Central Library, IIIT Allahabad');
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [securityQuestion, setSecurityQuestion] = useState('');

  if (!isOpen) return null;

  const handleApplyPreset = (type, presetTitle, presetDesc, catKey, presetLoc) => {
    setReportType(type);
    setTitle(presetTitle);
    setDescription(presetDesc);
    setCategoryKey(catKey);
    setLocation(presetLoc);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newItem = {
      id: `LF-2026-${Math.floor(100 + Math.random() * 900)}`,
      type: reportType,
      title,
      description,
      categoryKey,
      categoryName: CATEGORIES[categoryKey]?.label || 'General Item',
      location,
      dateReported: new Date().toISOString(),
      status: 'ACTIVE',
      contactName: contactName || 'Campus Student',
      contactPhone: contactPhone || '+91 98765 43210',
      image: reportType === 'FOUND'
        ? 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80'
        : 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      securityQuestion: securityQuestion || `What unique color or marking is on this ${CATEGORIES[categoryKey]?.label}?`,
      views: 1,
      upvotes: 1
    };

    onSubmitItem(newItem);
    onClose();

    // Reset Form
    setTitle('');
    setDescription('');
    setSecurityQuestion('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0F172A] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <PlusCircle className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Report Campus Item</h2>
              <p className="text-xs text-slate-400">Help students recover lost belongings on campus</p>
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
        <div className="p-6 overflow-y-auto space-y-5">
          
          {/* Preset Buttons for Easy Demo */}
          <div>
            <label className="block text-xs font-semibold text-blue-400 mb-2 uppercase tracking-wider">
              ⚡ Instant Test Presets (For Hackathon Testing)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleApplyPreset(
                  'FOUND',
                  'Found boAt Airdopes Earbuds Case',
                  'Found black wireless earbuds case on Desk #4 in Central Library.',
                  'ELECTRONICS',
                  'Central Library, IIIT Allahabad'
                )}
                className="p-2.5 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-left transition"
              >
                <div className="text-xs font-bold text-blue-300">🎧 Found Earbuds</div>
                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">Library Desk #4</p>
              </button>

              <button
                type="button"
                onClick={() => handleApplyPreset(
                  'FOUND',
                  'Found Student ID Card (B.Tech ECE)',
                  'Found ID card near Hostel 3 canteen seating area.',
                  'ID_CARDS',
                  'Hostel 3 Canteen'
                )}
                className="p-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-left transition"
              >
                <div className="text-xs font-bold text-emerald-300">🪪 Found ID Card</div>
                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">Hostel 3 Canteen</p>
              </button>

              <button
                type="button"
                onClick={() => handleApplyPreset(
                  'LOST',
                  'Lost Honda Scooter Key with Keychain',
                  'Lost scooter key near Computer Centre parking lot.',
                  'KEYS',
                  'CC3 Parking Lot'
                )}
                className="p-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-left transition"
              >
                <div className="text-xs font-bold text-amber-300">🔑 Lost Scooter Key</div>
                <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">CC3 Parking Lot</p>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Report Type Selector (FOUND vs LOST) */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Is this item Lost or Found?</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setReportType('FOUND')}
                  className={`py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 border ${
                    reportType === 'FOUND'
                      ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  <span>I FOUND AN ITEM</span>
                </button>

                <button
                  type="button"
                  onClick={() => setReportType('LOST')}
                  className={`py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-1.5 border ${
                    reportType === 'LOST'
                      ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 shadow-sm'
                      : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  <span>I LOST MY ITEM</span>
                </button>
              </div>
            </div>

            {/* Title */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Item Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. boAt Wireless Earbuds, Honda Key, B.Tech ID Card"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Category & Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Category</label>
                <select
                  value={categoryKey}
                  onChange={(e) => setCategoryKey(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
                >
                  {Object.entries(CATEGORIES).map(([key, cat]) => (
                    <option key={key} value={key}>{cat.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">Campus Location</label>
                <input
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Central Library, Hostel 3 Canteen"
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Item Description & Features</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe color, brand, scratches, or special marks..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Security Verification Question */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Ownership Verification Question (Optional)</label>
              <input
                type="text"
                value={securityQuestion}
                onChange={(e) => setSecurityQuestion(e.target.value)}
                placeholder="e.g. What color is the keychain sticker?"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-100 text-xs focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Submit CTA */}
            <div className="pt-3 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition"
              >
                CANCEL
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 shadow-lg shadow-blue-500/20 transition"
              >
                SUBMIT ITEM REPORT
              </button>
            </div>

          </form>

        </div>

      </div>
    </div>
  );
}
