"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { History, ArrowUpRight, ArrowDownRight, Clock, Search } from 'lucide-react';
import api from '@/lib/api';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const { data } = await api.get('/trade/transactions');
        setTransactions(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTransactions();
  }, []);

  if (loading) return <div className="p-8 text-center text-slate-400">Loading history...</div>;

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">History</h1>
          <p className="text-slate-400">View your past buy and sell orders</p>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
           <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
              <input type="text" placeholder="Search orders..." className="bg-slate-900 border border-white/5 pl-12 pr-4 py-2 rounded-xl text-sm outline-none focus:ring-1 focus:ring-blue-600" />
           </div>
           <div className="flex gap-2">
              <span className="bg-blue-600/10 text-blue-400 px-3 py-1.5 rounded-lg text-xs font-bold">ALL</span>
              <span className="text-slate-500 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-white/5 cursor-pointer transition-colors">BUY</span>
              <span className="text-slate-500 px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-white/5 cursor-pointer transition-colors">SELL</span>
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-slate-400 text-sm">
                <th className="px-8 py-5 font-semibold">Asset</th>
                <th className="px-8 py-5 font-semibold">Type</th>
                <th className="px-8 py-5 font-semibold">Quantity</th>
                <th className="px-8 py-5 font-semibold">Price</th>
                <th className="px-8 py-5 font-semibold">Total Amount</th>
                <th className="px-8 py-5 font-semibold text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {transactions.map((t) => (
                <tr key={t.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center font-bold text-blue-400">
                        {t.stock.symbol[0]}
                      </div>
                      <span className="font-bold">{t.stock.symbol}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold tracking-wider ${t.type === 'BUY' ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-600/20' : 'bg-rose-600/10 text-rose-400 border border-rose-600/20'}`}>
                      {t.type}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-medium">{t.quantity}</td>
                  <td className="px-8 py-6 text-slate-400">${t.price.toFixed(2)}</td>
                  <td className="px-8 py-6 font-bold text-blue-400">${t.totalAmount.toFixed(2)}</td>
                  <td className="px-8 py-6 text-right text-slate-500 text-sm">
                    {new Date(t.createdAt).toLocaleDateString()} <br />
                    <span className="text-[10px] opacity-60">{new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {transactions.length === 0 && (
            <div className="p-20 text-center text-slate-500">
               <History size={48} className="mx-auto mb-4 opacity-20" />
               <p>No transaction history found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
