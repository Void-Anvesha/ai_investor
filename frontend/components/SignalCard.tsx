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
    if (signal === 'BUY') return <TrendingUp className="w-6 h-6 text-green-400" />;
    if (signal === 'SELL') return <TrendingDown className="w-6 h-6 text-red-400" />;
    return <AlertCircle className="w-6 h-6 text-yellow-400" />;
  };

  const getSignalColor = () => {
    if (signal === 'BUY') return 'border-green-500 bg-green-950';
    if (signal === 'SELL') return 'border-red-500 bg-red-950';
    return 'border-yellow-500 bg-yellow-950';
  };

  const getSignalBgColor = () => {
    if (signal === 'BUY') return 'bg-green-500';
    if (signal === 'SELL') return 'bg-red-500';
    return 'bg-yellow-500';
  };

  const getRiskColor = () => {
    if (riskLevel === 'LOW') return 'text-green-400';
    if (riskLevel === 'MEDIUM') return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div
      className={cn(
        'p-6 rounded-lg border-2 cursor-pointer transition-all duration-300 hover:shadow-lg',
        getSignalColor()
      )}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3">
          {getSignalIcon()}
          <div>
            <h2 className="text-2xl font-bold text-white">{stock}</h2>
            <p className="text-xs text-gray-400">NSE Listed</p>
          </div>
        </div>
        <span className={cn('px-4 py-2 rounded font-bold text-white', getSignalBgColor())}>
          {signal}
        </span>
      </div>

      {/* Confidence Bar */}
      <div className="mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-300">Confidence</span>
          <span className="font-bold text-white">{(confidence * 100).toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${confidence * 100}%` }}
          />
        </div>
      </div>

      {/* Risk Level */}
      <div className="mb-4">
        <span className={cn('text-sm font-semibold', getRiskColor())}>
          Risk: {riskLevel}
        </span>
      </div>

      {/* Expected Move */}
      <div className="mb-4 p-3 rounded bg-slate-700 border border-slate-600">
        <p className="text-xs text-gray-400 mb-1">Expected Move</p>
        <p className="text-lg font-bold text-white">{expectedMove}</p>
        <p className="text-xs text-gray-400 mt-1">{timeHorizon}</p>
      </div>

      {/* Reasons (collapsed by default) */}
      {!isExpanded && (
        <div className="flex items-center justify-between text-sm text-gray-400 mt-4">
          <span>Click to see {reasons.length} reasons</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      )}

      {/* Expanded content */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-700 space-y-3 animate-in fade-in duration-300">
          <h3 className="text-sm font-semibold text-white">Why {signal}?</h3>
          {reasons.map((reason, i) => (
            <p key={i} className="text-sm text-gray-300 flex items-start gap-2">
              <span className="text-blue-400 mt-1">•</span>
              <span>{reason}</span>
            </p>
          ))}
          <div className="mt-4 pt-4 border-t border-gray-700">
            <p className="text-xs text-gray-500">
              Analysis provided by AI. Please do your own due diligence before trading.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
