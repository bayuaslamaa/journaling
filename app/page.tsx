'use client';

import { useEffect, useState } from 'react';
import { getTrades, getSettings } from '@/lib/storage';
import { getDailyPnL, getConsecutiveLosses, getMonthlyPnL } from '@/lib/analytics';
import { Trade, AppSettings } from '@/types/trade';
import { DailyPnLCard } from '@/components/dashboard/daily-pnl-card';
import { StopTradingAlert } from '@/components/dashboard/stop-trading-alert';
import { ConsistencyMeter } from '@/components/dashboard/consistency-meter';
import { RecentTrades } from '@/components/dashboard/recent-trades';
import { TrendingUp } from 'lucide-react';

export default function Home() {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [settings, setSettings] = useState<AppSettings>({ dailyTarget: 1000000, monthlyTarget: 30000000 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTrades(getTrades());
    setSettings(getSettings());
  }, []);

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-slate-400">Loading...</div>
      </div>
    );
  }

  const today = new Date();
  const dailyPnL = getDailyPnL(trades, today);
  const consecutiveLosses = getConsecutiveLosses(trades, today);
  const monthlyPnL = getMonthlyPnL(trades, today.getMonth(), today.getFullYear());

  return (
    <div className="min-h-screen p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pt-4 pb-2">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-7 h-7 text-[#22c55e]" />
            Trading Journal
          </h1>
          <p className="text-sm text-slate-400 mt-1">Professional Day Trader</p>
        </div>
      </div>

      {/* Stop Trading Alert */}
      <StopTradingAlert consecutiveLosses={consecutiveLosses} />

      {/* Daily P&L */}
      <DailyPnLCard amount={dailyPnL} />

      {/* Consistency Meter */}
      <ConsistencyMeter currentPnL={monthlyPnL} targetPnL={settings.monthlyTarget} />

      {/* Recent Trades */}
      <RecentTrades trades={trades} />
    </div>
  );
}

