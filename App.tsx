import React, { useState } from 'react';
import { LayoutDashboard, PlaySquare, BarChart, Search, Users, Lightbulb, TrendingUp, Menu, X } from 'lucide-react';
import Dashboard from './components/Dashboard';
import VideoPerformance from './components/VideoPerformance';
import TrafficDiscovery from './components/TrafficDiscovery';
import SeoSearch from './components/SeoSearch';
import AudienceVoice from './components/AudienceVoice';
import AiRecommendations from './components/AiRecommendations';
import GrowthReport from './components/GrowthReport';
import { MOCK_DATA } from './mockData';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'videos', label: 'Video Performance', icon: PlaySquare },
    { id: 'traffic', label: 'Traffic Sources', icon: BarChart },
    { id: 'seo', label: 'SEO & Search', icon: Search },
    { id: 'audience', label: 'Audience Voice', icon: Users },
    { id: 'recommendations', label: 'AI Strategy', icon: Lightbulb },
    { id: 'growth', label: 'Growth Report', icon: TrendingUp },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard data={MOCK_DATA} />;
      case 'videos': return <VideoPerformance data={MOCK_DATA} />;
      case 'traffic': return <TrafficDiscovery data={MOCK_DATA} />;
      case 'seo': return <SeoSearch data={MOCK_DATA} />;
      case 'audience': return <AudienceVoice data={MOCK_DATA} />;
      case 'recommendations': return <AiRecommendations data={MOCK_DATA} />;
      case 'growth': return <GrowthReport data={MOCK_DATA} />;
      default: return <Dashboard data={MOCK_DATA} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Sidebar Navigation - Desktop */}
      <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-slate-900/50 backdrop-blur-xl">
        <div className="p-6 border-b border-slate-800 flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            T
          </div>
          <span className="font-bold text-lg tracking-tight">Tubelytics AI</span>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200
                  ${isActive 
                    ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                  }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-800">
            <div className="bg-slate-800/50 rounded-lg p-3">
                <p className="text-xs text-slate-400 mb-2">Weekly Credits</p>
                <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-indigo-500 h-full w-3/4"></div>
                </div>
                <p className="text-right text-xs text-slate-500 mt-1">75/100</p>
            </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900">
           <div className="flex items-center space-x-2">
               <div className="w-6 h-6 bg-indigo-500 rounded flex items-center justify-center font-bold text-white text-xs">T</div>
               <span className="font-bold">Tubelytics</span>
           </div>
           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-300">
               {mobileMenuOpen ? <X /> : <Menu />}
           </button>
        </div>

        {/* Mobile Menu Overlay */}
        {mobileMenuOpen && (
            <div className="absolute top-14 left-0 w-full bg-slate-900 border-b border-slate-800 z-50 p-4 space-y-2 md:hidden">
                {navItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => { setActiveTab(item.id); setMobileMenuOpen(false); }}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium
                        ${activeTab === item.id ? 'bg-indigo-600/10 text-indigo-400' : 'text-slate-400'}`}
                    >
                        <item.icon size={18} />
                        <span>{item.label}</span>
                    </button>
                ))}
            </div>
        )}

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
           <div className="max-w-6xl mx-auto pb-12">
               <header className="mb-8 flex justify-between items-end">
                  <div>
                      <h1 className="text-3xl font-bold text-white">{navItems.find(n => n.id === activeTab)?.label}</h1>
                      <p className="text-slate-400 mt-1">Weekly Report: Oct 23 - Oct 30</p>
                  </div>
                  <div className="hidden md:block">
                      <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-lg shadow-indigo-600/20">
                          Export PDF
                      </button>
                  </div>
               </header>
               
               {renderContent()}
           </div>
        </div>
      </main>
    </div>
  );
};

export default App;
