'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trade } from '@/types/trade';
import { Badge } from '@/components/ui/badge';
import { formatIDR } from '@/lib/analytics';
import { format } from 'date-fns';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface RecentTradesProps {
    trades: Trade[];
}

export function RecentTrades({ trades }: RecentTradesProps) {
    const recentTrades = trades.slice(0, 5);

    if (recentTrades.length === 0) {
        return (
            <Card className="border-none bg-slate-800/50 backdrop-blur">
                <CardHeader>
                    <CardTitle className="text-lg text-slate-200">Recent Trades</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-slate-400 text-center py-4">
                        No trades yet. Start logging your trades!
                    </p>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border-none bg-slate-800/50 backdrop-blur">
            <CardHeader>
                <CardTitle className="text-lg text-slate-200">Recent Trades</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
                {recentTrades.map((trade) => (
                    <div
                        key={trade.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-slate-700/50 hover:bg-slate-700 transition-colors"
                    >
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-slate-100">{trade.assetPair}</span>
                                <Badge variant={trade.direction === 'long' ? 'default' : 'secondary'} className="text-xs">
                                    {trade.direction.toUpperCase()}
                                </Badge>
                                <Badge variant={trade.result === 'win' ? 'default' : 'destructive'} className="text-xs">
                                    {trade.result.toUpperCase()}
                                </Badge>
                            </div>
                            <p className="text-xs text-slate-400">{trade.strategy}</p>
                            <p className="text-xs text-slate-500">{format(new Date(trade.timestamp), 'MMM dd, HH:mm')}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className={`font-bold ${trade.profitLoss >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
                                {formatIDR(trade.profitLoss)}
                            </span>
                            {trade.profitLoss >= 0 ? (
                                <TrendingUp className="w-4 h-4 text-[#22c55e]" />
                            ) : (
                                <TrendingDown className="w-4 h-4 text-[#ef4444]" />
                            )}
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
