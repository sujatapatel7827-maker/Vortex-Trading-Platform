"use client";

import React, { useState, useEffect } from 'react';
import { User, Lock, Bell, Moon, Shield, Save } from 'lucide-react';

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
        <p className="text-slate-400">Manage your profile, security, and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Nav */}
        <div className="lg:col-span-4 space-y-2">
           <button className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl bg-blue-600 text-white font-bold transition-all">
              <User size={20} /> Profile Information
           </button>
           <button className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-slate-400 hover:bg-white/5 hover:text-white transition-all">
              <Lock size={20} /> Security & Password
           </button>
           <button className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-slate-400 hover:bg-white/5 hover:text-white transition-all">
              <Bell size={20} /> Notifications
           </button>
           <button className="w-full flex items-center gap-3 px-6 py-4 rounded-2xl text-slate-400 hover:bg-white/5 hover:text-white transition-all">
              <Shield size={20} /> Data Privacy
           </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-8 space-y-6">
           <div className="bg-white/5 border border-white/10 p-8 rounded-[40px] shadow-xl">
              <h3 className="text-xl font-bold mb-8">Personal Information</h3>
              <div className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                       <label className="text-sm text-slate-500 block mb-2">Full Name</label>
                       <input type="text" defaultValue={user?.name} className="w-full bg-slate-900 border border-white/5 rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-blue-600" />
                    </div>
                    <div>
                       <label className="text-sm text-slate-500 block mb-2">Email Address</label>
                       <input type="email" defaultValue={user?.email} disabled className="w-full bg-slate-900/50 border border-white/5 rounded-xl px-4 py-3 text-slate-500 cursor-not-allowed" />
                    </div>
                 </div>
                 
                 <div>
                    <label className="text-sm text-slate-500 block mb-2">Bio (Optional)</label>
                    <textarea rows={3} placeholder="Tell us about yourself..." className="w-full bg-slate-900 border border-white/5 rounded-xl px-4 py-3 outline-none focus:ring-1 focus:ring-blue-600"></textarea>
                 </div>

                 <div className="pt-4 flex justify-end">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-2xl flex items-center gap-2 transition-all shadow-xl shadow-blue-600/20">
                       <Save size={18} /> Save Changes
                    </button>
                 </div>
              </div>
           </div>

           <div className="bg-white/5 border border-white/10 p-8 rounded-[40px] shadow-xl">
              <div className="flex justify-between items-center mb-8">
                 <div>
                    <h3 className="text-xl font-bold">Preferences</h3>
                    <p className="text-sm text-slate-500">Customize your app experience</p>
                 </div>
                 <Moon className="text-blue-400" />
              </div>
              <div className="space-y-4">
                 <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                    <span>Dark Mode</span>
                    <div className="w-12 h-6 bg-blue-600 rounded-full relative">
                       <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                 </div>
                 <div className="flex justify-between items-center p-4 bg-white/5 rounded-2xl">
                    <span>Market Close Notifications</span>
                    <div className="w-12 h-6 bg-slate-700 rounded-full relative">
                       <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
