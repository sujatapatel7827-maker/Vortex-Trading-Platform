"use client";

import React from 'react';
import { HelpCircle, MessageCircle, FileText, ExternalLink, Search } from 'lucide-react';

export default function HelpPage() {
  const faqs = [
    { q: "How do I start trading?", a: "To start trading, first create an account and sign in. You'll receive a demo balance of $100,000. Browse the 'Markets' tab, select a stock, enter the quantity, and click 'Buy Now'." },
    { q: "What are the fees?", a: "Vortex is a zero-brokerage platform. We do not charge any commission on your trades in the simulation environment." },
    { q: "How are prices calculated?", a: "Stock prices are simulated in real-time based on market volatility and random walk algorithms to provide a realistic trading experience." },
    { q: "Is this real money?", a: "No, this is a simulated trading environment for educational purposes. No real currency is involved." },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold">How can we help?</h1>
        <p className="text-slate-400">Search our knowledge base or browse frequently asked questions</p>
        <div className="relative max-w-xl mx-auto mt-8">
           <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
           <input type="text" placeholder="Search for help topics..." className="w-full bg-white/5 border border-white/10 pl-16 pr-6 py-5 rounded-3xl text-lg outline-none focus:ring-2 focus:ring-blue-600 shadow-2xl shadow-blue-900/10" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="p-8 bg-white/5 border border-white/10 rounded-[40px] text-center hover:bg-white/10 transition-all cursor-pointer">
            <MessageCircle className="text-blue-400 mx-auto mb-4" size={32} />
            <h3 className="font-bold mb-2">Live Chat</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Speak with our support team in real-time.</p>
         </div>
         <div className="p-8 bg-white/5 border border-white/10 rounded-[40px] text-center hover:bg-white/10 transition-all cursor-pointer">
            <FileText className="text-emerald-400 mx-auto mb-4" size={32} />
            <h3 className="font-bold mb-2">Documentation</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Detailed guides for every feature.</p>
         </div>
         <div className="p-8 bg-white/5 border border-white/10 rounded-[40px] text-center hover:bg-white/10 transition-all cursor-pointer">
            <HelpCircle className="text-violet-400 mx-auto mb-4" size={32} />
            <h3 className="font-bold mb-2">Community</h3>
            <p className="text-xs text-slate-500 leading-relaxed">Join our forum and learn from peers.</p>
         </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold px-4">Popular Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-[32px] hover:border-blue-600/30 transition-all">
              <h4 className="font-bold text-lg mb-3 flex justify-between items-center">
                {faq.q}
                <ExternalLink size={16} className="text-slate-600" />
              </h4>
              <p className="text-slate-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-12 rounded-[50px] text-center text-white relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
         <h3 className="text-2xl font-bold mb-4">Still need help?</h3>
         <p className="text-blue-100 mb-8 max-w-md mx-auto">Our support team is available 24/7 to assist you with any technical or account-related issues.</p>
         <button className="bg-white text-blue-600 px-10 py-4 rounded-2xl font-bold shadow-2xl hover:bg-blue-50 transition-all">
            Contact Support
         </button>
      </div>
    </div>
  );
}
