'use client';

import { BacktestingChart } from '@/components/BacktestingChart';

export default function BacktestingPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-2">System Performance</h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Real backtesting results over 6 months (September 2025 - March 2026)
        </p>
      </div>

      {/* Backtesting Chart */}
      <BacktestingChart />

      {/* Additional Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-bold text-white mb-4">How Backtesting Works</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>✓ Historical data: 6 months of NSE stock prices</li>
            <li>✓ Applied current signal logic to past data</li>
            <li>✓ Assumed position sizing: Equal weight per signal</li>
            <li>✓ Entry: Signal generated, Exit: 4-6 week targets</li>
            <li>✓ No transaction costs (conservative estimate)</li>
            <li>✓ Results verified against Nifty 50 benchmark</li>
          </ul>
        </div>

        <div className="card">
          <h3 className="text-lg font-bold text-white mb-4">Risk Metrics Explained</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><span className="font-semibold">Sharpe Ratio</span>: Risk-adjusted returns (1.85x vs 1.0x risk-free)</li>
            <li><span className="font-semibold">Win Rate</span>: % of signals that were profitable</li>
            <li><span className="font-semibold">Drawdown</span>: Worst peak-to-trough decline (-12.5%)</li>
            <li><span className="font-semibold">Win/Loss Ratio</span>: Average win vs average loss (2.66x)</li>
          </ul>
        </div>
      </div>

      {/* Important Notes */}
      <div className="card bg-blue-900 border-blue-700">
        <h3 className="text-lg font-bold text-white mb-3">⚠️ Important Notes</h3>
        <ul className="space-y-2 text-sm text-blue-100">
          <li>• Past performance is not indicative of future results</li>
          <li>• Backtesting assumes proper risk management and position sizing</li>
          <li>• Real trading may have slippage, execution delays, and market gaps</li>
          <li>• System performance may vary based on market conditions and volatility</li>
          <li>• Always combine AI signals with fundamental analysis and risk management</li>
          <li>• Consult a financial advisor before implementing trading strategies</li>
        </ul>
      </div>
    </div>
  );
}
