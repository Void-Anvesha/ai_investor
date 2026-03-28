import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(value);
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value > 0 ? '+' : ''}${value.toFixed(decimals)}%`;
}

export function getSignalColor(signal: string): string {
  switch (signal) {
    case 'BUY':
      return 'from-green-500 to-emerald-600';
    case 'SELL':
      return 'from-red-500 to-rose-600';
    case 'HOLD':
      return 'from-yellow-500 to-orange-600';
    default:
      return 'from-slate-500 to-slate-600';
  }
}

export function getRiskColor(riskLevel: string): string {
  switch (riskLevel) {
    case 'LOW':
      return 'text-green-400 bg-green-900 border-green-700';
    case 'MEDIUM':
      return 'text-yellow-400 bg-yellow-900 border-yellow-700';
    case 'HIGH':
      return 'text-red-400 bg-red-900 border-red-700';
    default:
      return 'text-slate-400 bg-slate-700 border-slate-600';
  }
}
