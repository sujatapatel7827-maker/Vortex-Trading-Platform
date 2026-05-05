"use client";

import React from 'react';
import { BarChart3, User, LogOut, Bell } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const Navbar = ({ user, onLogout }: { user: any; onLogout: () => void }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/5 backdrop-blur-lg border-b border-white/10 px-6 py-3 flex justify-between items-center">
      <Link href="/dashboard" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
        <div className="bg-blue-600 p-2 rounded-lg">
          <BarChart3 className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Vortex
        </span>
      </Link>

      <div className="flex items-center gap-6">
        <button className="text-slate-400 hover:text-white relative">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="h-8 w-px bg-white/10"></div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold">{user?.name}</p>
            <p className="text-xs text-blue-400 font-medium">${parseFloat(user?.balance).toLocaleString()}</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            onClick={onLogout}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <LogOut size={20} />
          </motion.button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
