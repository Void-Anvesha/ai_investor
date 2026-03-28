'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { AlertTriangle, CheckCircle, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PortfolioAnalysisProps {
  analysis: any;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export function PortfolioAnalysis({ analysis }: PortfolioAnalysisProps) {
  const [sectorData, setSectorData] = useState<any[]>([]);

  useEffect(() => {
    if (analysis?.portfolio_analysis?.sector_exposure) {
      const data = Object.entries(analysis.portfolio_analysis.sector_exposure).map(
        ([sector, percentage]: any) => ({
          name: sector,
          value: percentage,
        })
      );
      setSectorData(data.filter((d) => d.value > 0));
    }
  }, [analysis]);

  const portfolioAnalysis = analysis?.portfolio_analysis || {};
  const riskLevel = portfolioAnalysis.risk_level || 'MEDIUM';
  const recommendations = portfolioAnalysis.recommendations || [];
  const recommendedTrades = analysis?.recommended_trades || [];

  const getRiskColor = () => {
    switch (riskLevel) {
      case 'LOW':
        return 'text-green-400 bg-green-900 border-green-700';
      case 'HIGH':
        return 'text-red-400 bg-red-900 border-red-700';
      default:
        return 'text-yellow-400 bg-yellow-900 border-yellow-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <p className="text-gray-400 text-sm mb-2">Portfolio Value</p>
          <p className="text-3xl font-bold text-white">
            ₹{(portfolioAnalysis.total_portfolio_value || 0).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="card">
          <p className="text-gray-400 text-sm mb-2">Number of Holdings</p>
          <p className="text-3xl font-bold text-white">{portfolioAnalysis.num_holdings || 0}</p>
        </div>
        <div className={cn('card rounded-lg border-2 flex flex-col justify-center', getRiskColor())}>
          <p className="text-gray-300 text-sm mb-2">Risk Level</p>
          <p className="text-3xl font-bold">{riskLevel}</p>
          <p className="text-xs mt-2 opacity-75">
            Concentration: {portfolioAnalysis.concentration_risk?.toFixed(1) || 0}%
          </p>
        </div>
      </div>

      {/* Sector Allocation */}
      {sectorData.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-lg font-bold mb-4 text-white">Sector Allocation</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value.toFixed(1)}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="card space-y-4">
            <h3 className="text-lg font-bold text-white">Sector Details</h3>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {sectorData.map((sector, idx) => (
                <div key={sector.name} className="flex items-center justify-between p-2 rounded bg-slate-700">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                    />
                    <span className="text-white font-medium">{sector.name}</span>
                  </div>
                  <span className="text-gray-300">{sector.value.toFixed(1)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          {riskLevel === 'HIGH' ? (
            <AlertTriangle className="w-5 h-5 text-red-400" />
          ) : (
            <CheckCircle className="w-5 h-5 text-blue-400" />
          )}
          <h3 className="text-lg font-bold text-white">Recommendations</h3>
        </div>

        <div className="space-y-3">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="p-3 rounded bg-slate-700 border border-slate-600">
              <p className="text-white text-sm">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Trades */}
      {recommendedTrades.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-green-400" />
            Recommended Trades (Perfect Fit)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedTrades.slice(0, 2).map((trade) => (
              <div key={trade.stock} className="p-4 rounded-lg bg-slate-700 border border-green-600">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-white text-lg">{trade.stock}</span>
                  <span className="bg-green-600 text-white text-xs font-bold px-2 py-1 rounded">
                    {trade.signal}
                  </span>
                </div>
                <p className="text-gray-300 text-sm mb-2">{trade.expected_move}</p>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span>Confidence: {(trade.confidence * 100).toFixed(0)}%</span>
                  <span>Risk: {trade.risk_level}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
