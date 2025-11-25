import React from 'react';
import { LayoutGrid, Users, Settings, Bell, Command } from 'lucide-react';

export const Sidebar: React.FC = () => {
  return (
    <div className="w-20 lg:w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed left-0 top-0 z-50 transition-all duration-300">
      <div className="p-6 flex items-center gap-3 text-white mb-6">
        <div className="bg-indigo-600 p-2 rounded-lg">
          <Command size={24} />
        </div>
        <span className="font-bold text-xl hidden lg:block tracking-tight">Presence</span>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <NavItem icon={<LayoutGrid size={20} />} label="Dashboard" active />
        <NavItem icon={<Users size={20} />} label="Team Directory" />
        <NavItem icon={<Bell size={20} />} label="Notifications" badge="3" />
        <NavItem icon={<Settings size={20} />} label="Settings" />
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xs">
            RCA
          </div>
          <div className="hidden lg:block">
            <p className="text-sm font-medium text-white">Rca Team</p>
            <p className="text-xs text-slate-500">Free Plan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode; label: string; active?: boolean; badge?: string }> = ({ icon, label, active, badge }) => (
  <button className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50' : 'hover:bg-slate-800 hover:text-white'}`}>
    {icon}
    <span className="hidden lg:block text-sm font-medium flex-1 text-left">{label}</span>
    {badge && <span className="hidden lg:flex h-5 w-5 items-center justify-center bg-red-500 text-white text-[10px] font-bold rounded-full">{badge}</span>}
  </button>
);