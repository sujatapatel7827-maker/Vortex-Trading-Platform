"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Search, Filter, ArrowUpRight, Plus, Star } from 'lucide-react';
import api from '@/lib/api';

export default function MarketsPage() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [watchlist, setWatchlist] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [stocksRes, watchlistRes] = await Promise.all([
        api.get('/stocks/public/all'),
        api.get('/watchlist/all')
      ]);
      setStocks(stocksRes.data);
      setWatchlist(watchlistRes.data.map((w: any) => w.stock.id));
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const toggleWatchlist = async (stockId: number) => {
    try {
      const isInWatchlist = watchlist.includes(stockId);
      if (isInWatchlist) {
        await api.delete(`/watchlist/remove/${stockId}`);
      } else {
        await api.post('/watchlist/add', { stockId });
      }
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="p-8 text-center text-slate-400">Scanning markets...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Market Overview</h1>
          <p className="text-slate-400">Discover and explore available assets in real-time</p>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 p-4 rounded-[28px] flex flex-wrap gap-4 items-center">
         <div className="relative flex-1 min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input type="text" placeholder="Search by name or symbol..." className="w-full bg-slate-900 border border-white/5 pl-12 pr-4 py-3 rounded-2xl text-sm outline-none focus:ring-1 focus:ring-blue-600" />
         </div>
         <div className="flex gap-2">
            <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-5 py-3 rounded-2xl text-sm font-bold border border-white/5 transition-all">
               <Filter size={16} /> Filter
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-blue-600/20">
               Live Updates
            </button>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {stocks.map((stock) => (
          <motion.div 
            key={stock.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 border border-white/10 p-8 rounded-[40px] hover:bg-white/10 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4">
               <button 
                 onClick={() => toggleWatchlist(stock.id)}
                 className={`p-2 rounded-xl border transition-all ${watchlist.includes(stock.id) ? 'bg-amber-500/20 border-amber-500/30 text-amber-500' : 'border-white/5 text-slate-600 hover:text-white'}`}
               >
                 <Star size={18} fill={watchlist.includes(stock.id) ? "currentColor" : "none"} />
               </button>
            </div>

            <div className="flex items-center gap-4 mb-8">
               <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-xl font-bold text-blue-400 shadow-xl border border-white/5">
                 {stock.symbol[0]}
               </div>
               <div>
                  <h4 className="text-xl font-bold leading-none mb-1">{stock.symbol}</h4>
                  <p className="text-sm text-slate-500 font-medium">{stock.name}</p>
               </div>
            </div>

            <div className="flex items-end justify-between">
               <div>
                  <p className="text-3xl font-black mb-1">${stock.currentPrice.toFixed(2)}</p>
                  <p className={`flex items-center gap-1 text-sm font-bold ${stock.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {stock.changePercent >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    {stock.changePercent}%
                  </p>
               </div>
               <button className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl transition-all group-hover:scale-110">
                  <Plus size={20} className="text-white" />
               </button>
            </div>

            <div className="mt-8 h-1 w-full bg-white/5 rounded-full overflow-hidden">
               <div className={`h-full ${stock.changePercent >= 0 ? 'bg-emerald-500' : 'bg-rose-500'}`} style={{ width: '40%' }}></div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
