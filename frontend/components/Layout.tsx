'use client';

import { ReactNode } from 'react';
import { Radar, TrendingUp } from 'lucide-react';
import Link from 'next/link';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 group-hover:shadow-lg transition-shadow">
              <Radar className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-white">Opportunity Radar</h1>
              <p className="text-xs text-gray-400">AI-Powered Stock Signals</p>
            </div>
          </Link>

          <nav className="flex items-center gap-6">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/portfolio" className="text-gray-300 hover:text-white transition-colors">
              Portfolio
            </Link>
            <Link href="/backtesting" className="text-gray-300 hover:text-white transition-colors flex items-center gap-1">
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
      <footer className="border-t border-slate-700 bg-slate-900/50 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-500 text-sm">
          <p>Built with ❤️ for Hackathon • AI Investor © 2026</p>
          <p className="mt-2">Disclaimer: This is for educational purposes. Not financial advice.</p>
        </div>
      </footer>
    </div>
  );
}
