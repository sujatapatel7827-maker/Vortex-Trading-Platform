"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, PieChart } from 'lucide-react';
import api from '@/lib/api';

export default function PortfolioPage() {
  const [portfolio, setPortfolio] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const { data } = await api.get('/trade/portfolio');
        setPortfolio(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  if (loading) return <div className="p-8 text-center text-slate-400">Loading holdings...</div>;

  const totalValue = portfolio.reduce((acc, p) => acc + (p.quantity * p.stock.currentPrice), 0);
  const totalInvestment = portfolio.reduce((acc, p) => acc + (p.quantity * p.avgBuyPrice), 0);
  const totalProfit = totalValue - totalInvestment;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Portfolio</h1>
          <p className="text-slate-400">Manage and track your active investments</p>
        </div>
        <div className="bg-blue-600/10 border border-blue-600/20 px-6 py-3 rounded-2xl">
          <p className="text-xs text-blue-400 font-medium">Portfolio Value</p>
          <p className="text-xl font-bold">${totalValue.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <p className="text-slate-500 text-sm mb-1">Total Returns</p>
            <h3 className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {totalProfit >= 0 ? '+' : ''}${totalProfit.toLocaleString()}
            </h3>
         </div>
         <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <p className="text-slate-500 text-sm mb-1">Total Investment</p>
            <h3 className="text-2xl font-bold">${totalInvestment.toLocaleString()}</h3>
         </div>
         <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
            <p className="text-slate-500 text-sm mb-1">Profit Percentage</p>
            <h3 className={`text-2xl font-bold ${totalProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {totalInvestment > 0 ? ((totalProfit / totalInvestment) * 100).toFixed(2) : '0.00'}%
            </h3>
         </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-white/5 text-slate-400 text-sm">
              <th className="px-8 py-5 font-semibold">Asset</th>
              <th className="px-8 py-5 font-semibold">Quantity</th>
              <th className="px-8 py-5 font-semibold">Avg. Price</th>
              <th className="px-8 py-5 font-semibold">Current Price</th>
              <th className="px-8 py-5 font-semibold text-right">Returns</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {portfolio.map((p) => {
              const profit = (p.stock.currentPrice - p.avgBuyPrice) * p.quantity;
              return (
                <tr key={p.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center font-bold text-blue-400">
                        {p.stock.symbol[0]}
                      </div>
                      <div>
                        <p className="font-bold">{p.stock.symbol}</p>
                        <p className="text-xs text-slate-500">{p.stock.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 font-medium">{p.quantity}</td>
                  <td className="px-8 py-6 text-slate-400">${p.avgBuyPrice.toFixed(2)}</td>
                  <td className="px-8 py-6 font-bold">${p.stock.currentPrice.toFixed(2)}</td>
                  <td className="px-8 py-6 text-right">
                    <p className={`font-bold ${profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {profit >= 0 ? '+' : ''}${profit.toFixed(2)}
                    </p>
                    <p className={`text-xs ${profit >= 0 ? 'text-emerald-400/60' : 'text-rose-400/60'}`}>
                       {((profit / (p.avgBuyPrice * p.quantity)) * 100).toFixed(2)}%
                    </p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {portfolio.length === 0 && (
          <div className="p-20 text-center">
            <div className="bg-blue-600/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
               <PieChart className="text-blue-500" size={40} />
            </div>
            <h3 className="text-xl font-bold mb-2">No Investments Yet</h3>
            <p className="text-slate-500 mb-8 max-w-xs mx-auto">Start building your wealth by investing in your favorite stocks.</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-bold transition-all shadow-xl shadow-blue-600/20">
              Browse Markets
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
