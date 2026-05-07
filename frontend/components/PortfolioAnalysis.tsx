'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { AlertTriangle, CheckCircle, Eye } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PortfolioAnalysisProps {
  analysis: any;
}

const COLORS = ['#14b8a6', '#06b6d4', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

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
        return 'text-emerald-700 bg-emerald-50 border-emerald-300';
      case 'HIGH':
        return 'text-red-700 bg-red-50 border-red-300';
      default:
        return 'text-amber-700 bg-amber-50 border-amber-300';
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <p className="text-slate-600 text-sm mb-2">Portfolio Value</p>
          <p className="text-3xl font-bold text-slate-900">
            ₹{(portfolioAnalysis.total_portfolio_value || 0).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="card">
          <p className="text-slate-600 text-sm mb-2">Number of Holdings</p>
          <p className="text-3xl font-bold text-slate-900">{portfolioAnalysis.num_holdings || 0}</p>
        </div>
        <div className={cn('card rounded-lg border-2 flex flex-col justify-center', getRiskColor())}>
          <p className="text-slate-700 text-sm mb-2">Risk Level</p>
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
            <h3 className="text-lg font-bold mb-4 text-slate-900">Sector Allocation</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${(value as number).toFixed(1)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${(value as number).toFixed(1)}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="card space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Sector Details</h3>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {sectorData.map((sector, idx) => (
                <div key={sector.name} className="flex items-center justify-between p-3 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                    />
                    <span className="text-slate-900 font-medium">{sector.name}</span>
                  </div>
                  <span className="text-slate-600 font-semibold">{sector.value.toFixed(1)}%</span>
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
            <AlertTriangle className="w-5 h-5 text-red-600" />
          ) : (
            <CheckCircle className="w-5 h-5 text-teal-600" />
          )}
          <h3 className="text-lg font-bold text-slate-900">Recommendations</h3>
        </div>

        <div className="space-y-3">
          {recommendations.map((rec: string, idx: number) => (
            <div key={idx} className="p-3 rounded bg-teal-50 border border-teal-200">
              <p className="text-slate-900 text-sm">{rec}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recommended Trades */}
      {recommendedTrades.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5 text-emerald-600" />
            Recommended Trades (Perfect Fit)
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedTrades.slice(0, 2).map((trade: any) => (
              <div key={trade.stock} className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-bold text-slate-900 text-lg">{trade.stock}</span>
                  <span className="bg-emerald-600 text-white text-xs font-bold px-2 py-1 rounded">
                    {trade.signal}
                  </span>
                </div>
                <p className="text-slate-600 text-sm mb-2">{trade.expected_move}</p>
                <div className="flex justify-between items-center text-xs text-slate-500">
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
