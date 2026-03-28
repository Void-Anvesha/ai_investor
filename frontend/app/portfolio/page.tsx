'use client';

import { useState } from 'react';
import { PortfolioUploader } from '@/components/PortfolioUploader';
import { PortfolioAnalysis } from '@/components/PortfolioAnalysis';
import { AlertCircle } from 'lucide-react';

export default function PortfolioPage() {
  const [analysis, setAnalysis] = useState<any>(null);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Portfolio Intelligence</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Upload your stock holdings to analyze risk, diversification, and get AI-powered recommendations
        </p>
      </div>

      {/* Main Content */}
      <div>
        {!analysis && <PortfolioUploader onAnalysisComplete={setAnalysis} />}

        {analysis && (
          <div className="space-y-6">
            {/* Back button */}
            <button
              onClick={() => setAnalysis(null)}
              className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-900 rounded-lg transition-all duration-200 hover:shadow-md active:scale-95 font-medium"
            >
              ← Analyze Different Portfolio
            </button>

            {/* Analysis Results */}
            <PortfolioAnalysis analysis={analysis} />

            {/* Disclaimer */}
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-slate-900 mb-1">Disclaimer</p>
                <p className="text-slate-700">
                  This analysis is for educational purposes only. Not financial advice. Past performance does not guarantee future results.
                  Always consult with a qualified financial advisor before making investment decisions.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
