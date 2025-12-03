import React, { useState, useEffect } from 'react';
import GlandNavigation from './components/GlandNavigation';
import InfoPanel from './components/InfoPanel';
import ChatWidget from './components/ChatWidget';
import { GlandType, ViewMode, GlandData } from './types';
import { fetchGlandDetails } from './services/geminiService';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [selectedGland, setSelectedGland] = useState<GlandType>(GlandType.PITUITARY);
  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.PHYSIOLOGY);
  const [data, setData] = useState<GlandData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Initial Fetch & Update on Change
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const result = await fetchGlandDetails(selectedGland);
        setData(result);
      } catch (error) {
        console.error("Failed to load gland data", error);
        // Fallback minimal data if API fails to prevent white screen
        setData({
          overview: "Could not load data from AI service. Please check your API configuration.",
          location: selectedGland,
          hormones: [],
          regulationLoop: "Unavailable",
          diseases: []
        });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [selectedGland]);

  const handleGlandSelect = (gland: GlandType) => {
    setSelectedGland(gland);
    setViewMode(ViewMode.PHYSIOLOGY); // Reset to physio on change
    setMobileMenuOpen(false);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50 text-slate-900">
      {/* Mobile Menu Button */}
      <button 
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md border border-slate-200"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} className="text-slate-600" /> : <Menu size={24} className="text-teal-600" />}
      </button>

      {/* Sidebar Navigation */}
      <div className={`
        fixed inset-y-0 left-0 z-40 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <GlandNavigation selectedGland={selectedGland} onSelect={handleGlandSelect} />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col relative w-full h-full overflow-hidden">
        <InfoPanel 
          data={data} 
          loading={loading} 
          viewMode={viewMode} 
          setViewMode={setViewMode}
          selectedGland={selectedGland}
          onSelect={handleGlandSelect}
        />
        
        {/* Floating AI Chat */}
        <ChatWidget currentGland={selectedGland} />
      </main>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-30 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default App;