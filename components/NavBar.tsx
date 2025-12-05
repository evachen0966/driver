import React from 'react';
import { TabView } from '../types';
import { LayoutDashboard, MapPinned as MapIcon, History, Settings } from 'lucide-react';

interface NavBarProps {
  currentTab: TabView;
  onTabChange: (tab: TabView) => void;
}

export const NavBar: React.FC<NavBarProps> = ({ currentTab, onTabChange }) => {
  const navItems = [
    { id: TabView.ORDER_HALL, label: '接單大廳', icon: LayoutDashboard },
    { id: TabView.MY_TRIPS, label: '我的行程', icon: MapIcon },
    { id: TabView.HISTORY, label: '歷史訂單', icon: History },
    { id: TabView.SETTINGS, label: '設定', icon: Settings },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex justify-around items-center h-[calc(64px+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const isActive = currentTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`flex flex-col items-center justify-center w-full h-full active:bg-slate-50 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <item.icon className={`w-6 h-6 mb-1 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
            <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
};