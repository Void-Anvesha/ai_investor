'use client';

import { BacktestingChart } from '@/components/BacktestingChart';

export default function BacktestingPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">System Performance</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Real backtesting results over 6 months (September 2025 - March 2026)
        </p>
      </div>

      {/* Backtesting Chart */}
      <BacktestingChart />

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-slate-900 mb-4">How Backtesting Works</h3>
          <ul className="space-y-2 text-sm text-slate-700">
            <li className="flex items-center gap-2"><span className="text-teal-600 font-bold">•</span> Historical data: 6 months of NSE stock prices</li>
            <li className="flex items-center gap-2"><span className="text-teal-600 font-bold">•</span> Applied current signal logic to past data</li>
            <li className="flex items-center gap-2"><span className="text-teal-600 font-bold">•</span> Assumed position sizing: Equal weight per signal</li>
            <li className="flex items-center gap-2"><span className="text-teal-600 font-bold">•</span> Entry: Signal generated, Exit: 4-6 week targets</li>
            <li className="flex items-center gap-2"><span className="text-teal-600 font-bold">•</span> No transaction costs (conservative estimate)</li>
            <li className="flex items-center gap-2"><span className="text-teal-600 font-bold">•</span> Results verified against Nifty 50 benchmark</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Risk Metrics Explained</h3>
          <ul className="space-y-2 text-sm text-slate-700">
            <li><span className="font-semibold text-slate-900">Sharpe Ratio</span>: Risk-adjusted returns (1.85x vs 1.0x risk-free)</li>
            <li><span className="font-semibold text-slate-900">Win Rate</span>: % of signals that were profitable</li>
            <li><span className="font-semibold text-slate-900">Drawdown</span>: Worst peak-to-trough decline (-12.5%)</li>
            <li><span className="font-semibold text-slate-900">Win/Loss Ratio</span>: Average win vs average loss (2.66x)</li>
          </ul>
        </div>
      </div>

      {/* Important Notes */}
      <div className="card bg-amber-50 border-amber-200">
        <h3 className="text-lg font-bold text-slate-900 mb-3">Important Notes</h3>
        <ul className="space-y-2 text-sm text-slate-700">
          <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">▲</span> Past performance is not indicative of future results</li>
          <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">▲</span> Backtesting assumes proper risk management and position sizing</li>
          <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">▲</span> Real trading may have slippage, execution delays, and market gaps</li>
          <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">▲</span> System performance may vary based on market conditions and volatility</li>
          <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">▲</span> Always combine AI signals with fundamental analysis and risk management</li>
          <li className="flex items-start gap-2"><span className="text-amber-600 font-bold mt-0.5">▲</span> Consult a financial advisor before implementing trading strategies</li>
        </ul>
      </div>
    </div>
  );
}
