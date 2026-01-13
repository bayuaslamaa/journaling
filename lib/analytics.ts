import { Trade, Strategy } from '@/types/trade';
import { startOfDay, endOfDay, startOfMonth, endOfMonth, isSameDay } from 'date-fns';

/**
 * Get trades for a specific date
 */
export function getTradesForDate(trades: Trade[], date: Date): Trade[] {
  const start = startOfDay(date);
  const end = endOfDay(date);
  
  return trades.filter(trade => {
    const tradeDate = new Date(trade.timestamp);
    return tradeDate >= start && tradeDate <= end;
  });
}

/**
 * Calculate daily P&L for a specific date
 */
export function getDailyPnL(trades: Trade[], date: Date): number {
  const dayTrades = getTradesForDate(trades, date);
  return dayTrades.reduce((sum, trade) => sum + trade.profitLoss, 0);
}

/**
 * Get consecutive losses for a specific date
 * Returns the count of consecutive losses up to and including the given date
 */
export function getConsecutiveLosses(trades: Trade[], date: Date): number {
  const dayTrades = getTradesForDate(trades, date);
  
  // Sort by timestamp ascending (oldest first)
  const sortedTrades = [...dayTrades].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
  
  let consecutiveLosses = 0;
  
  // Count from the end backwards
  for (let i = sortedTrades.length - 1; i >= 0; i--) {
    if (sortedTrades[i].result === 'loss') {
      consecutiveLosses++;
    } else {
      break; // Stop at first win
    }
  }
  
  return consecutiveLosses;
}

/**
 * Check if trading should be stopped based on the 3-loss rule
 */
export function shouldStopTrading(trades: Trade[], date: Date = new Date()): boolean {
  return getConsecutiveLosses(trades, date) >= 3;
}

/**
 * Calculate win rate by strategy
 */
export function getWinRateByStrategy(trades: Trade[]): Record<Strategy, { winRate: number; totalTrades: number; avgPnL: number }> {
  const strategies: Strategy[] = ['Breakout', 'Momentum (RSI/MA)', 'Mean Reversion', 'Scalping'];
  
  const result = {} as Record<Strategy, { winRate: number; totalTrades: number; avgPnL: number }>;
  
  strategies.forEach(strategy => {
    const strategyTrades = trades.filter(t => t.strategy === strategy);
    const totalTrades = strategyTrades.length;
    
    if (totalTrades === 0) {
      result[strategy] = { winRate: 0, totalTrades: 0, avgPnL: 0 };
      return;
    }
    
    const wins = strategyTrades.filter(t => t.result === 'win').length;
    const winRate = (wins / totalTrades) * 100;
    const avgPnL = strategyTrades.reduce((sum, t) => sum + t.profitLoss, 0) / totalTrades;
    
    result[strategy] = { winRate, totalTrades, avgPnL };
  });
  
  return result;
}

/**
 * Get monthly P&L for a specific month and year
 */
export function getMonthlyPnL(trades: Trade[], month: number, year: number): number {
  const start = startOfMonth(new Date(year, month, 1));
  const end = endOfMonth(new Date(year, month, 1));
  
  return trades
    .filter(trade => {
      const tradeDate = new Date(trade.timestamp);
      return tradeDate >= start && tradeDate <= end;
    })
    .reduce((sum, trade) => sum + trade.profitLoss, 0);
}

/**
 * Get consistency progress (cumulative P&L vs monthly target)
 * Returns a percentage (0-100+)
 */
export function getConsistencyProgress(trades: Trade[], monthlyTarget: number): number {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const monthlyPnL = getMonthlyPnL(trades, currentMonth, currentYear);
  
  if (monthlyTarget === 0) return 0;
  
  return (monthlyPnL / monthlyTarget) * 100;
}

/**
 * Get daily cumulative P&L data for chart (current month)
 */
export interface DailyPnLData {
  date: string; // YYYY-MM-DD
  cumulativePnL: number;
  dailyPnL: number;
}

export function getDailyCumulativePnL(trades: Trade[]): DailyPnLData[] {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  
  const start = startOfMonth(new Date(currentYear, currentMonth, 1));
  const end = new Date(); // Up to today
  
  const dailyData: Map<string, number> = new Map();
  
  // Get all trades for current month
  const monthTrades = trades.filter(trade => {
    const tradeDate = new Date(trade.timestamp);
    return tradeDate >= start && tradeDate <= end;
  });
  
  // Group by day
  monthTrades.forEach(trade => {
    const tradeDate = new Date(trade.timestamp);
    const dateKey = tradeDate.toISOString().split('T')[0]; // YYYY-MM-DD
    
    const current = dailyData.get(dateKey) || 0;
    dailyData.set(dateKey, current + trade.profitLoss);
  });
  
  // Build cumulative data
  const result: DailyPnLData[] = [];
  let cumulative = 0;
  
  // Sort keys chronologically
  const sortedDates = Array.from(dailyData.keys()).sort();
  
  sortedDates.forEach(date => {
    const dailyPnL = dailyData.get(date) || 0;
    cumulative += dailyPnL;
    
    result.push({
      date,
      cumulativePnL: cumulative,
      dailyPnL,
    });
  });
  
  return result;
}

/**
 * Format currency in IDR
 */
export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
