"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Shield, Zap, Globe, ArrowRight, TrendingUp, Users, Award, TrendingDown, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/20 rounded-full blur-[120px]"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="bg-blue-600 p-2 rounded-xl">
            <BarChart3 className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight">Vortex</span>
        </Link>
        <div className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-400">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#market-preview" className="hover:text-white transition-colors">Markets</a>
          <a href="#stats" className="hover:text-white transition-colors">About Us</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-bold hover:text-blue-400 transition-colors">Login</Link>
          <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-blue-600/20 transition-all transform hover:-translate-y-0.5">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8"
        >
          <span className="bg-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full">NEW</span>
          <span className="text-xs text-slate-300">Experience zero-brokerage trading in 2026</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
        >
          The Future of <br />
          <span className="bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">Modern Trading</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl text-slate-400 text-lg md:text-xl mb-12 leading-relaxed"
        >
          Empower your financial future with our lightning-fast trading platform.
          Buy, sell, and manage your portfolio with zero fees and expert insights.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl text-lg font-bold shadow-xl shadow-blue-600/30 transition-all flex items-center gap-2 group">
            Start Trading Now
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#market-preview" className="bg-white/5 hover:bg-white/10 text-white px-10 py-4 rounded-2xl text-lg font-bold border border-white/10 transition-all flex items-center justify-center">
            View Markets
          </a>
        </motion.div>

        {/* Dashboard Preview */}
        <Link href="/login" className="block w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-24 w-full rounded-[40px] border border-white/10 p-4 bg-white/5 backdrop-blur-3xl shadow-2xl overflow-hidden cursor-pointer group"
          >
            <div className="bg-slate-900 rounded-[32px] aspect-[16/9] overflow-hidden border border-white/10 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent"></div>
              <img
                src="https://images.unsplash.com/photo-1611974717483-585824cca708?q=80&w=2070&auto=format&fit=crop"
                alt="Dashboard Preview"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8 glass-card group-hover:scale-110 transition-transform">
                  <TrendingUp className="text-blue-400 w-16 h-16 mx-auto mb-4" />
                  <p className="text-2xl font-bold">Launch Dashboard</p>
                </div>
              </div>
            </div>
          </motion.div>
        </Link>
      </section>

      {/* Market Preview Section */}
      <section id="market-preview" className="relative z-10 py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Live Market Pulse</h2>
          <p className="text-slate-400">Glimpse into the world-class assets waiting for you.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { symbol: 'AAPL', name: 'Apple Inc.', price: '185.92', change: '+1.25%', up: true },
            { symbol: 'TSLA', name: 'Tesla, Inc.', price: '171.05', change: '-2.45%', up: false },
            { symbol: 'NVDA', name: 'NVIDIA Corp.', price: '875.28', change: '+3.20%', up: true },
            { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '154.34', change: '+1.10%', up: true },
          ].map((stock, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-blue-600/10 rounded-xl flex items-center justify-center font-bold text-blue-400">
                  {stock.symbol[0]}
                </div>
                <div className={`flex items-center gap-1 text-xs font-bold ${stock.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {stock.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {stock.change}
                </div>
              </div>
              <h4 className="font-bold text-lg">{stock.symbol}</h4>
              <p className="text-xs text-slate-500 mb-4">{stock.name}</p>
              <p className="text-2xl font-black">${stock.price}</p>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
           <Link href="/login" className="text-blue-400 font-bold hover:underline flex items-center justify-center gap-2">
              View all 150+ assets <ArrowRight size={16} />
           </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="relative z-10 py-24 bg-white/[0.02]">
        <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <h4 className="text-4xl font-bold text-white mb-2">$4.2B+</h4>
            <p className="text-slate-500 text-sm">Trading Volume</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold text-white mb-2">1.2M+</h4>
            <p className="text-slate-500 text-sm">Active Users</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold text-white mb-2">150+</h4>
            <p className="text-slate-500 text-sm">Stock Options</p>
          </div>
          <div>
            <h4 className="text-4xl font-bold text-white mb-2">0.0ms</h4>
            <p className="text-slate-500 text-sm">Execution Latency</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-32 container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Why Choose Vortex?</h2>
          <p className="text-slate-400 max-w-xl mx-auto">Built for both beginners and pro traders, our platform provides everything you need to succeed.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link href="/signup" className="p-10 bg-white/5 border border-white/10 rounded-[40px] hover:bg-white/10 transition-all group block">
            <div className="bg-blue-600/20 p-4 rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform">
              <Shield className="text-blue-400 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Bank-Grade Security</h3>
            <p className="text-slate-400 leading-relaxed mb-6">Your assets are protected with the highest level of encryption and multi-sig security protocols.</p>
            <span className="text-blue-400 font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              Learn More <ArrowRight size={16} />
            </span>
          </Link>

          <Link href="/signup" className="p-10 bg-white/5 border border-white/10 rounded-[40px] hover:bg-white/10 transition-all group block">
            <div className="bg-emerald-600/20 p-4 rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform">
              <Zap className="text-emerald-400 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Instant Execution</h3>
            <p className="text-slate-400 leading-relaxed mb-6">Trade at the speed of light. Our proprietary matching engine ensures 0.0ms delay in orders.</p>
            <span className="text-emerald-400 font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              Learn More <ArrowRight size={16} />
            </span>
          </Link>

          <Link href="/signup" className="p-10 bg-white/5 border border-white/10 rounded-[40px] hover:bg-white/10 transition-all group block">
            <div className="bg-violet-600/20 p-4 rounded-2xl w-fit mb-8 group-hover:scale-110 transition-transform">
              <Globe className="text-violet-400 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Global Markets</h3>
            <p className="text-slate-400 leading-relaxed mb-6">Access US, EU, and Asian markets from a single account. Trade stocks, commodities, and more.</p>
            <span className="text-violet-400 font-bold flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              Learn More <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 py-32 container mx-auto px-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[50px] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 relative z-10">Ready to start your <br /> investment journey?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link href="/signup" className="bg-white text-blue-600 px-12 py-5 rounded-2xl text-xl font-bold hover:bg-blue-50 transition-all shadow-2xl">
              Create Free Account
            </Link>
            <Link href="/login" className="bg-transparent border-2 border-white/30 text-white px-12 py-5 rounded-2xl text-xl font-bold hover:bg-white/10 transition-all flex items-center justify-center">
              Login to Trade
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-20 border-t border-white/5">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <BarChart3 className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight">Vortex</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed">
              Vortex is the world's most trusted trading platform. Join millions of users worldwide.
            </p>
          </div>
          <div>
            <h5 className="font-bold mb-6">Product</h5>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Spot Trading</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Derivatives</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Markets</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6">Company</h5>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold mb-6">Support</h5>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-6 mt-20 pt-8 border-t border-white/5 text-center text-slate-600 text-xs">
          © 2024 Vortex Trading Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
