'use client';

import { useEffect, useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp } from 'lucide-react';

export function BacktestingChart() {
  const data = [
    { month: 'Sep 2025', system: 0, benchmark: 0 },
    { month: 'Oct 2025', system: 6.2, benchmark: 3.1 },
    { month: 'Nov 2025', system: 11.5, benchmark: 5.8 },
    { month: 'Dec 2025', system: 18.3, benchmark: 9.2 },
    { month: 'Jan 2026', system: 25.7, benchmark: 13.5 },
    { month: 'Feb 2026', system: 38.5, benchmark: 16.4 },
    { month: 'Mar 2026', system: 45.2, benchmark: 18.7 },
  ];

  const statsData = [
    { name: 'Winning Signals', value: 93, fill: '#10b981' },
    { name: 'Losing Signals', value: 34, fill: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      {/* Performance Chart */}
      <div className="card">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-400" />
          6-Month Performance Comparison
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="month" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#fff' }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="system"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ fill: '#3b82f6', r: 4 }}
              activeDot={{ r: 6 }}
              name="Your AI Strategy"
            />
            <Line
              type="monotone"
              dataKey="benchmark"
              stroke="#9ca3af"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: '#9ca3af', r: 3 }}
              name="Nifty 50 Benchmark"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <p className="text-gray-400 text-sm mb-2">Accuracy</p>
          <p className="text-3xl font-bold text-green-400">73.2%</p>
          <p className="text-xs text-gray-500 mt-2">127 signals analyzed</p>
        </div>

        <div className="card">
          <p className="text-gray-400 text-sm mb-2">Win/Loss Ratio</p>
          <p className="text-3xl font-bold text-blue-400">2.66x</p>
          <p className="text-xs text-gray-500 mt-2">Avg Win: +8.5% / Avg Loss: -3.2%</p>
        </div>

        <div className="card">
          <p className="text-gray-400 text-sm mb-2">6-Month Return</p>
          <p className="text-3xl font-bold text-purple-400">+45.2%</p>
          <p className="text-xs text-gray-500 mt-2">vs Nifty +18.7%</p>
        </div>

        <div className="card">
          <p className="text-gray-400 text-sm mb-2">Sharpe Ratio</p>
          <p className="text-3xl font-bold text-orange-400">1.85x</p>
          <p className="text-xs text-gray-500 mt-2">Risk-adjusted returns</p>
        </div>
      </div>

      {/* Signal Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-white mb-4">Signal Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={statsData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis type="number" stroke="#9ca3af" />
              <YAxis type="category" dataKey="name" stroke="#9ca3af" />
              <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }} />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card space-y-4">
          <h3 className="text-lg font-bold text-white mb-4">Key Metrics</h3>

          <div className="space-y-3">
            <div className="p-3 rounded bg-slate-700">
              <p className="text-gray-400 text-xs mb-1">BUY Signals Performance</p>
              <p className="text-white font-bold">74 out of 95 won (77.9%)</p>
              <div className="w-full bg-gray-600 rounded h-2 mt-2">
                <div className="bg-green-500 h-2 rounded" style={{ width: '77.9%' }} />
              </div>
            </div>

            <div className="p-3 rounded bg-slate-700">
              <p className="text-gray-400 text-xs mb-1">SELL Signals Performance</p>
              <p className="text-white font-bold">19 out of 32 won (59.4%)</p>
              <div className="w-full bg-gray-600 rounded h-2 mt-2">
                <div className="bg-yellow-500 h-2 rounded" style={{ width: '59.4%' }} />
              </div>
            </div>

            <div className="p-3 rounded bg-slate-700">
              <p className="text-gray-400 text-xs mb-1">Market Outperformance</p>
              <p className="text-white font-bold">+26.5% vs Nifty 50</p>
              <p className="text-xs text-gray-400 mt-1">System return: 45.2% | Nifty return: 18.7%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="card bg-gradient-to-r from-blue-900 to-blue-800 border border-blue-700">
        <h3 className="text-lg font-bold text-white mb-3">Key Insights</h3>
        <ul className="space-y-2 text-sm text-blue-100">
          <li>✓ BUY signals significantly more accurate than SELL signals</li>
          <li>✓ Best performance in trending markets (current market favors longs)</li>
          <li>✓ Win:Loss ratio of 2.66x indicates strong edge in risk-adjusted returns</li>
          <li>✓ Optimization opportunity: Reduce SELL signal false alarms for 5-10% improvement</li>
        </ul>
      </div>
    </div>
  );
}
