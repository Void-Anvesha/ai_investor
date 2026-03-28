'use client';

import { useState } from 'react';
import { ChevronDown, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SignalCardProps {
  stock: string;
  signal: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  reasons: string[];
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  expectedMove: string;
  timeHorizon: string;
  onClick?: () => void;
}

export function SignalCard({
  stock,
  signal,
  confidence,
  reasons,
  riskLevel,
  expectedMove,
  timeHorizon,
  onClick,
}: SignalCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getSignalIcon = () => {
    if (signal === 'BUY') return <TrendingUp className="w-6 h-6 text-emerald-600" />;
    if (signal === 'SELL') return <TrendingDown className="w-6 h-6 text-red-600" />;
    return <AlertCircle className="w-6 h-6 text-amber-600" />;
  };

  const getSignalColor = () => {
    if (signal === 'BUY') return 'border-emerald-200 bg-emerald-50';
    if (signal === 'SELL') return 'border-red-200 bg-red-50';
    return 'border-amber-200 bg-amber-50';
  };

  const getSignalBgColor = () => {
    if (signal === 'BUY') return 'bg-emerald-600 text-white';
    if (signal === 'SELL') return 'bg-red-600 text-white';
    return 'bg-amber-600 text-white';
  };

  const getRiskColor = () => {
    if (riskLevel === 'LOW') return 'text-emerald-700 bg-emerald-100';
    if (riskLevel === 'MEDIUM') return 'text-amber-700 bg-amber-100';
    return 'text-red-700 bg-red-100';
  };

  return (
    <div
      className={cn(
        'p-6 rounded-lg border cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 active:scale-95',
        getSignalColor()
      )}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          {getSignalIcon()}
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{stock}</h2>
            <p className="text-xs text-slate-500">NSE Listed</p>
          </div>
        </div>
        <span className={cn('px-4 py-2 rounded-lg font-bold text-sm', getSignalBgColor())}>
          {signal}
        </span>
      </div>

      {/* Confidence Bar */}
      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-slate-600">Confidence</span>
          <span className="font-bold text-slate-900">{(confidence * 100).toFixed(0)}%</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-teal-500 to-blue-500 h-2 rounded-full transition-all duration-500"
            style={{ width: `${confidence * 100}%` }}
          />
        </div>
      </div>

      {/* Risk Level */}
      <div className="mb-4">
        <span className={cn('text-sm font-semibold px-2 py-1 rounded', getRiskColor())}>
          Risk: {riskLevel}
        </span>
      </div>

      {/* Expected Move */}
      <div className="mb-4 p-3 rounded-lg bg-slate-100 border border-slate-200">
        <p className="text-xs text-slate-600 mb-1">Expected Move</p>
        <p className="text-lg font-bold text-slate-900">{expectedMove}</p>
        <p className="text-xs text-slate-500 mt-1">{timeHorizon}</p>
      </div>

      {/* Reasons (collapsed by default) */}
      {!isExpanded && (
        <div className="flex items-center justify-between text-sm text-slate-600 mt-4">
          <span>Click to see {reasons.length} reasons</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      )}

      {/* Expanded content */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-slate-200 space-y-3 animate-in fade-in duration-300">
          <h3 className="text-sm font-semibold text-slate-900">Why {signal}?</h3>
          {reasons.map((reason, i) => (
            <p key={i} className="text-sm text-slate-700 flex items-start gap-2">
              <span className="text-teal-600 mt-1 font-bold">•</span>
              <span>{reason}</span>
            </p>
          ))}
          <div className="mt-4 pt-4 border-t border-slate-200">
            <p className="text-xs text-slate-500">
              Analysis provided by AI. Please do your own due diligence before trading.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
