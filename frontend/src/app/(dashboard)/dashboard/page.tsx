"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Plus, Minus, Search, ArrowUpRight, ArrowDownRight, Wallet, Activity, Briefcase } from 'lucide-react';
import StockChart from '@/components/StockChart';
import api from '@/lib/api';

export default function DashboardPage() {
  const [stocks, setStocks] = useState<any[]>([]);
  const [selectedStock, setSelectedStock] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [watchlist, setWatchlist] = useState<any[]>([]);
  const [portfolio, setPortfolio] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [stocksRes, watchlistRes, portfolioRes] = await Promise.all([
        api.get('/stocks/public/all'),
        api.get('/watchlist/all'),
        api.get('/trade/portfolio')
      ]);
      setStocks(stocksRes.data);
      setWatchlist(watchlistRes.data.map((w: any) => w.stock));
      setPortfolio(portfolioRes.data);
      if (!selectedStock && stocksRes.data.length > 0) setSelectedStock(stocksRes.data[0]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleTrade = async (type: 'BUY' | 'SELL') => {
    try {
      await api.post(`/trade/${type.toLowerCase()}`, { stockId: selectedStock.id, quantity });
      fetchData();
      alert(`${type} order successful!`);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Transaction failed');
    }
  };

  const toggleWatchlist = async (stock: any) => {
    try {
      const isInWatchlist = watchlist.some(s => s.id === stock.id);
      if (isInWatchlist) {
        await api.delete(`/watchlist/remove/${stock.id}`);
      } else {
        await api.post('/watchlist/add', { stockId: stock.id });
      }
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-full">
    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
      <Activity className="text-blue-600" size={40} />
    </motion.div>
  </div>;

  return (
    <div className="space-y-6">
      {/* Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-blue-600/10 border border-blue-600/20 p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Wallet size={80} />
          </div>
          <p className="text-blue-400 font-medium mb-1">Total Balance</p>
          <h3 className="text-3xl font-bold">$100,000.00</h3>
          <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm">
            <TrendingUp size={16} />
            <span>+2.4% today</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-emerald-600/10 border border-emerald-600/20 p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Activity size={80} />
          </div>
          <p className="text-emerald-400 font-medium mb-1">Total Profit</p>
          <h3 className="text-3xl font-bold">$4,250.30</h3>
          <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm">
            <ArrowUpRight size={16} />
            <span>Up $120.50</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-violet-600/10 border border-violet-600/20 p-6 rounded-3xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Briefcase size={80} />
          </div>
          <p className="text-violet-400 font-medium mb-1">Invested Value</p>
          <h3 className="text-3xl font-bold">$12,840.00</h3>
          <div className="mt-4 flex items-center gap-2 text-slate-400 text-sm">
            <span>8 Active Stocks</span>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Content: Chart & Trading */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl shadow-xl">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-2xl font-bold">{selectedStock?.name}</h2>
                  <span className="bg-white/10 px-2 py-0.5 rounded text-xs text-slate-400">{selectedStock?.symbol}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold">${selectedStock?.currentPrice}</span>
                  <span className={`flex items-center gap-1 ${selectedStock?.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'} font-medium`}>
                    {selectedStock?.changePercent >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                    {selectedStock?.changePercent}%
                  </span>
                </div>
              </div>
              <button 
                onClick={() => toggleWatchlist(selectedStock)}
                className={`p-3 rounded-2xl border transition-all ${watchlist.some(s => s.id === selectedStock?.id) ? 'bg-blue-600 border-blue-600 text-white' : 'border-white/10 hover:bg-white/5 text-slate-400'}`}
              >
                <Plus size={20} />
              </button>
            </div>
            
            <StockChart symbol={selectedStock?.symbol} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Watchlist Section */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl h-[400px] flex flex-col">
              <h3 className="font-bold mb-4 flex items-center gap-2">
                <Search size={18} className="text-slate-500" /> Watchlist
              </h3>
              <div className="overflow-y-auto flex-1 space-y-3 pr-2 scrollbar-hide">
                <AnimatePresence mode='popLayout'>
                  {watchlist.map(stock => (
                    <motion.div 
                      key={stock.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      onClick={() => setSelectedStock(stock)}
                      className={`flex justify-between items-center p-4 rounded-2xl cursor-pointer transition-all ${selectedStock?.id === stock.id ? 'bg-blue-600/20 border border-blue-600/30' : 'hover:bg-white/5 border border-transparent'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${stock.changePercent >= 0 ? 'bg-emerald-600/10 text-emerald-400' : 'bg-rose-600/10 text-rose-400'}`}>
                          {stock.changePercent >= 0 ? <ArrowUpRight size={18}/> : <ArrowDownRight size={18}/>}
                        </div>
                        <div>
                          <p className="font-bold">{stock.symbol}</p>
                          <p className="text-xs text-slate-500">{stock.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${stock.currentPrice}</p>
                        <p className={`text-xs ${stock.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {stock.changePercent}%
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {watchlist.length === 0 && <p className="text-sm text-slate-500 text-center mt-12">Your watchlist is empty</p>}
              </div>
            </div>

            {/* Trading Section */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
              <h3 className="font-bold mb-6">Quick Trade</h3>
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-slate-400 block mb-3">Quantity to Trade</label>
                  <div className="flex items-center gap-4">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors"><Minus size={20}/></button>
                    <input 
                      type="number" 
                      value={quantity} 
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      className="flex-1 bg-slate-900 border border-white/10 rounded-xl py-3 text-center font-bold text-xl outline-none focus:ring-2 focus:ring-blue-600"
                    />
                    <button onClick={() => setQuantity(quantity + 1)} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-colors"><Plus size={20}/></button>
                  </div>
                </div>
                
                <div className="space-y-3 pt-2">
                  <div className="flex justify-between text-slate-400">
                    <span>Est. Price</span>
                    <span className="text-white">${selectedStock?.currentPrice}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg pt-3 border-t border-white/5">
                    <span className="text-slate-400">Total</span>
                    <span className="text-blue-400">${(selectedStock?.currentPrice * quantity).toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleTrade('BUY')} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-emerald-600/20 transition-all">Buy Now</motion.button>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleTrade('SELL')} className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-rose-600/20 transition-all">Sell Now</motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar: All Stocks & Activity */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white/5 border border-white/10 p-6 rounded-3xl h-[500px] flex flex-col">
            <h3 className="font-bold mb-4">Market Assets</h3>
            <div className="flex-1 overflow-y-auto space-y-2 pr-2 scrollbar-hide">
              {stocks.map(stock => (
                <div 
                  key={stock.id} 
                  onClick={() => setSelectedStock(stock)}
                  className={`flex justify-between items-center p-3 rounded-xl cursor-pointer transition-all ${selectedStock?.id === stock.id ? 'bg-white/10' : 'hover:bg-white/5'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center font-bold text-blue-400">
                      {stock.symbol[0]}
                    </div>
                    <div>
                      <p className="font-bold text-sm">{stock.symbol}</p>
                      <p className="text-[10px] text-slate-500">{stock.name}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">${stock.currentPrice}</p>
                    <p className={`text-[10px] ${stock.changePercent >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {stock.changePercent}%
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-6 rounded-3xl text-white">
            <h3 className="font-bold mb-2">Upgrade to Pro</h3>
            <p className="text-blue-100 text-sm mb-4">Get real-time insights and advanced trading tools.</p>
            <button className="w-full bg-white text-blue-600 font-bold py-3 rounded-xl hover:bg-blue-50 transition-colors">
              Go Professional
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
