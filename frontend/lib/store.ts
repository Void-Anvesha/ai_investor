import { create } from 'zustand';

interface Signal {
  stock: string;
  signal: 'BUY' | 'SELL' | 'HOLD';
  confidence: number;
  reasons: string[];
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH';
  expected_move: string;
  time_horizon: string;
  timestamp?: string;
}

interface PortfolioState {
  signals: Signal[];
  loading: boolean;
  error: string | null;
  selectedSignal: Signal | null;
  setSignals: (signals: Signal[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSelectedSignal: (signal: Signal | null) => void;
}

export const useSignalStore = create<PortfolioState>((set) => ({
  signals: [],
  loading: false,
  error: null,
  selectedSignal: null,
  setSignals: (signals) => set({ signals }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setSelectedSignal: (selectedSignal) => set({ selectedSignal }),
}));
