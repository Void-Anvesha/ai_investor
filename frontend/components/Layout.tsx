'use client';

import { ReactNode } from 'react';
import { Radio, TrendingUp } from 'lucide-react';
import Link from 'next/link';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2.5 rounded-lg bg-gradient-to-br from-teal-600 to-teal-700 group-hover:shadow-lg transition-shadow duration-300">
              <Radio className="w-6 h-6 text-white" strokeWidth={2} />
            </div>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold text-slate-900">Opportunity Radar</h1>
              <p className="text-xs text-slate-600">AI-Powered Stock Signals</p>
            </div>
          </Link>

          <nav className="flex items-center gap-8">
            <Link href="/" className="text-slate-700 hover:text-teal-600 transition-colors duration-200 font-medium">
              Dashboard
            </Link>
            <Link href="/portfolio" className="text-slate-700 hover:text-teal-600 transition-colors duration-200 font-medium">
              Portfolio
            </Link>
            <Link href="/backtesting" className="text-slate-700 hover:text-teal-600 transition-colors duration-200 font-medium flex items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              Performance
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-slate-600 text-sm">
          <p>Built with dedication for Financial Analysis • AI Investor © 2026</p>
          <p className="mt-2">Disclaimer: This is for educational purposes. Not financial advice.</p>
        </div>
      </footer>
    </div>
  );
}
