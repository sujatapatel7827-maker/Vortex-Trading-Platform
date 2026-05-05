"use client";

import React from 'react';
import { LayoutDashboard, TrendingUp, Briefcase, History, Settings, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Sidebar = () => {
  const pathname = usePathname();
  
  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Markets', icon: TrendingUp, path: '/markets' },
    { name: 'Portfolio', icon: Briefcase, path: '/portfolio' },
    { name: 'Transactions', icon: History, path: '/transactions' },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-64 bg-slate-950 border-r border-white/5 p-4 hidden lg:flex flex-col">
      <div className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link 
            key={item.name} 
            href={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              pathname === item.path 
                ? 'bg-blue-600/10 text-blue-400 font-bold' 
                : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </Link>
        ))}
      </div>

      <div className="pt-4 border-t border-white/5 space-y-2">
        <Link href="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all">
          <Settings size={20} />
          <span>Settings</span>
        </Link>
        <Link href="/help" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all">
          <HelpCircle size={20} />
          <span>Help Center</span>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
