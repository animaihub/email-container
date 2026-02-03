
import React, { useState } from 'react';
import { MENU_ITEMS, INITIAL_CAMPAIGNS } from './constants';
import Dashboard from './pages/Dashboard';
import Campaigns from './pages/Campaigns';
import EmailSend from './pages/EmailSend';
import { Campaign } from './types';
import { Menu, X, Bell, User } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard campaigns={campaigns} />;
      case 'campaigns':
        return <Campaigns campaigns={campaigns} setCampaigns={setCampaigns} />;
      case 'send':
        return <EmailSend campaigns={campaigns} setCampaigns={setCampaigns} />;
      default:
        return <Dashboard campaigns={campaigns} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out z-20`}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen ? (
            <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">ZenMail</h1>
          ) : (
            <div className="w-8 h-8 bg-indigo-600 rounded-lg" />
          )}
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-slate-100 rounded-lg lg:hidden"
          >
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                activeTab === item.id
                  ? 'bg-indigo-50 text-indigo-600 font-semibold'
                  : 'text-slate-500 hover:bg-slate-50'
              }`}
            >
              {item.icon}
              {isSidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center overflow-hidden">
              <img src="https://picsum.photos/seed/marketer/200" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-sm font-medium text-slate-900 truncate">Alex Rivera</p>
                <p className="text-xs text-slate-500 truncate">Digital Marketer</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 rounded-lg hidden lg:block"
            >
              <Menu className="w-5 h-5 text-slate-500" />
            </button>
            <h2 className="text-lg font-semibold text-slate-800">
              {MENU_ITEMS.find(i => i.id === activeTab)?.label}
            </h2>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-lg">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="flex items-center gap-2 p-1 pl-2 hover:bg-slate-50 rounded-lg border border-transparent hover:border-slate-200 transition-all">
              <User className="w-5 h-5 text-slate-500" />
              <span className="text-sm font-medium text-slate-700 hidden sm:inline">My Account</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto space-y-8">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
