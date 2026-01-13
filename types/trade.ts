export type Direction = 'long' | 'short';
export type Strategy = 'Breakout' | 'Momentum (RSI/MA)' | 'Mean Reversion' | 'Scalping';
export type TradeResult = 'win' | 'loss';

export interface Trade {
  id: string;
  timestamp: string; // ISO format
  assetPair: string; // e.g., "BTC/USDT"
  direction: Direction;
  strategy: Strategy;
  confluence: string; // Reasoning/notes
  result: TradeResult;
  profitLoss: number; // In IDR (Rupiah)
  riskRewardRatio: string; // e.g., "1:2", "1:3"
}

export interface AppSettings {
  dailyTarget: number; // Default: 1000000 (Rp 1M)
  monthlyTarget: number; // Calculated as dailyTarget * 30
}
