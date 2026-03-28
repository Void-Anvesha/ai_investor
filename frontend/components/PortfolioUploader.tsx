'use client';

import { useState } from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { portfolioAPI } from '@/lib/api';

interface PortfolioUploaderProps {
  onAnalysisComplete?: (analysis: any) => void;
}

const SAMPLE_CSV = `TCS,10,3500
INFY,15,1600
RELIANCE,5,2800`;

export function PortfolioUploader({ onAnalysisComplete }: PortfolioUploaderProps) {
  const [csvInput, setCsvInput] = useState(SAMPLE_CSV);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const parseCSV = (csv: string) => {
    const lines = csv.trim().split('\n');
    const holdings = lines.map((line) => {
      const [symbol, qty, buyPrice] = line.split(',').map((v) => v.trim());
      return {
        symbol: symbol.toUpperCase(),
        qty: parseInt(qty, 10),
        buy_price: parseFloat(buyPrice),
      };
    });
    return holdings;
  };

  const handleAnalyze = async () => {
    try {
      setLoading(true);
      setError(null);

      const holdings = parseCSV(csvInput);

      // Validate
      if (holdings.length === 0) {
        setError('Please enter at least one holding');
        return;
      }

      const analysis = await portfolioAPI.analyze(holdings);
      onAnalysisComplete?.(analysis);
    } catch (err: any) {
      setError(err.message || 'Error analyzing portfolio');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="card">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Upload className="w-5 h-5 text-blue-400" />
          Analyze Your Portfolio
        </h3>

        <p className="text-sm text-gray-400 mb-4">
          Format: <code className="bg-slate-900 px-2 py-1 rounded text-blue-300">SYMBOL,QTY,BUY_PRICE</code>
        </p>

        <textarea
          value={csvInput}
          onChange={(e) => setCsvInput(e.target.value)}
          className="w-full h-32 bg-slate-900 border border-slate-700 rounded-lg p-4 text-white text-sm font-mono placeholder-gray-600 focus:outline-none focus:border-blue-500"
          placeholder="Example&#10;TCS,10,3500&#10;INFY,15,1600&#10;RELIANCE,5,2800"
        />

        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}

        <button
          onClick={handleAnalyze}
          disabled={loading}
          className="mt-4 btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? 'Analyzing...' : 'Analyze Portfolio'}
        </button>
      </div>

      <p className="text-xs text-gray-500 text-center">
        Your portfolio data is analyzed locally. No data is stored on our servers.
      </p>
    </div>
  );
}
