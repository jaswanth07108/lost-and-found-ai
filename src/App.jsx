import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import JudgeDemoBanner from './components/JudgeDemoBanner';
import ItemCard from './components/ItemCard';
import ReportModal from './components/ReportModal';
import ClaimModal from './components/ClaimModal';
import AiMatchModal from './components/AiMatchModal';
import Footer from './components/Footer';
import { INITIAL_ITEMS } from './data/initialItems';
import { CATEGORIES, matchItemWithFoundList } from './services/aiMatchEngine';
import { Search, Filter, PlusCircle, Sparkles, CheckCircle2, Headphones, CreditCard, Key, BookOpen, Briefcase, Watch } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('feed'); // 'feed' or 'recovered'
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Modals
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [selectedClaimItem, setSelectedClaimItem] = useState(null);
  const [selectedMatchTargetItem, setSelectedMatchTargetItem] = useState(null);

  // Judge Simulation State
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(0);
  const [simulationStepText, setSimulationStepText] = useState('');

  // Upvote Handler
  const handleUpvote = (itemId) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, upvotes: item.upvotes + 1 };
      }
      return item;
    }));
  };

  // Submit New Item
  const handleSubmitItem = (newItem) => {
    setItems(prev => [newItem, ...prev]);
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.7 } });
  };

  // Mark Item Recovered
  const handleMarkRecovered = (itemId) => {
    setItems(prev => prev.map(item => {
      if (item.id === itemId) {
        return { ...item, status: 'RECOVERED' };
      }
      return item;
    }));
  };

  // 1-Click Judge Simulation (30-second live match flow)
  const handleTriggerJudgeDemo = () => {
    if (isSimulating) return;

    setIsSimulating(true);
    setSimulationStep(1);
    setSimulationStepText('Step 1: Student reports lost item: "Lost boAt Earbuds Case near Central Library"...');

    // Stage 1: Add Lost Item
    setTimeout(() => {
      const lostItem = {
        id: `LF-2026-${Math.floor(800 + Math.random() * 100)}`,
        type: 'LOST',
        title: 'boAt Airdopes Wireless Earbuds Charging Case',
        description: 'Lost black charging case near Central Library Reading Desk 4.',
        categoryKey: 'ELECTRONICS',
        categoryName: 'Electronics & Gadgets',
        location: 'Central Library, IIIT Allahabad',
        dateReported: new Date().toISOString(),
        status: 'ACTIVE',
        contactName: 'Student Demo User',
        contactPhone: '+91 98765 43210',
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
        securityQuestion: 'What is written on the sticker inside the charging case lid?',
        views: 1,
        upvotes: 5
      };

      setItems(prev => [lostItem, ...prev]);
      
      setSimulationStep(2);
      setSimulationStepText('Step 2: AI Visual Match Engine scans all reported found items and finds 96% MATCH!');

      // Stage 2: Open Match Modal
      setTimeout(() => {
        const foundList = items.filter(i => i.type === 'FOUND' && i.status === 'ACTIVE');
        setSelectedMatchTargetItem(lostItem);

        setSimulationStep(3);
        setSimulationStepText('Step 3: Ownership Verification question checked ("What is written inside case lid?")...');

        // Stage 3: Auto-Claim & Recover
        setTimeout(() => {
          setSelectedMatchTargetItem(null);
          setSelectedClaimItem(foundList[0]);

          setSimulationStep(4);
          setSimulationStepText('Step 4: Ownership Verified! Item status updated to RECOVERED! 🎉');

          confetti({ particleCount: 120, spread: 100, origin: { y: 0.6 } });

          setTimeout(() => {
            setIsSimulating(false);
          }, 3000);

        }, 4000);

      }, 4000);

    }, 3000);
  };

  const handleResetDemo = () => {
    setIsSimulating(false);
    setSimulationStep(0);
    setSimulationStepText('');
    setItems(INITIAL_ITEMS);
  };

  // Filter Items
  const activeItems = items.filter(i => activeTab === 'recovered' ? i.status === 'RECOVERED' : i.status === 'ACTIVE');
  const filteredItems = activeItems.filter(item => {
    const matchesCat = selectedCategory === 'ALL' || item.categoryKey === selectedCategory;
    const matchesSearch = !searchQuery || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const foundCount = items.filter(i => i.status === 'RECOVERED').length;

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col font-sans">
      
      {/* Header Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReportModal={() => setIsReportModalOpen(true)}
        onTriggerJudgeDemo={handleTriggerJudgeDemo}
        isSimulating={isSimulating}
        totalItems={items.length}
        recoveredCount={foundCount}
      />

      {/* Judge Demo Banner */}
      <JudgeDemoBanner
        currentStep={simulationStep}
        totalSteps={4}
        stepText={simulationStepText}
        onReset={handleResetDemo}
        isSimulating={isSimulating}
      />

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Search & Filter Header Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 shadow-lg">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search lost or found items (e.g. Earbuds, ID card, keys, library)..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:border-blue-500 placeholder:text-slate-500"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === 'ALL'
                  ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Categories
            </button>

            {Object.entries(CATEGORIES).map(([key, cat]) => (
              <button
                key={key}
                onClick={() => setSelectedCategory(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === key
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat.label.split(' ')[0]}
              </button>
            ))}
          </div>

        </div>

        {/* Item Cards Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onUpvote={handleUpvote}
                onOpenClaim={(i) => setSelectedClaimItem(i)}
                onFindMatch={(i) => setSelectedMatchTargetItem(i)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-900/40 rounded-2xl border border-slate-800">
            <Search className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-slate-300">No Matching Items Found</h3>
            <p className="text-xs text-slate-500 mt-1">Try adjusting your search terms or report a new item.</p>
          </div>
        )}

      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        onSubmitItem={handleSubmitItem}
      />

      <ClaimModal
        item={selectedClaimItem}
        onClose={() => setSelectedClaimItem(null)}
        onMarkRecovered={handleMarkRecovered}
      />

      <AiMatchModal
        targetLostItem={selectedMatchTargetItem}
        foundItemsList={items.filter(i => i.type === 'FOUND' && i.status === 'ACTIVE')}
        onClose={() => setSelectedMatchTargetItem(null)}
        onSelectMatch={(item) => setSelectedClaimItem(item)}
      />

    </div>
  );
}
