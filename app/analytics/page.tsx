'use client';

import { useEffect, useState } from 'react';
import { getTrades } from '@/lib/storage';
import { getWinRateByStrategy, getDailyCumulativePnL, formatIDR } from '@/lib/analytics';
import { Trade, Strategy } from '@/types/trade';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp } from 'lucide-react';

export default function AnalyticsPage() {
    const [trades, setTrades] = useState<Trade[]>([]);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        setTrades(getTrades());
    }, []);

    if (!mounted) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-slate-400">Loading...</div>
            </div>
        );
    }

    const strategyStats = getWinRateByStrategy(trades);
    const dailyData = getDailyCumulativePnL(trades);

    return (
        <div className="min-h-screen p-4">
            {/* Header */}
            <div className="flex items-center gap-3 pt-4 pb-6">
                <TrendingUp className="w-7 h-7 text-[#22c55e]" />
                <h1 className="text-2xl font-bold text-slate-100">Analytics</h1>
            </div>

            <Tabs defaultValue="strategy" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2 bg-slate-800">
                    <TabsTrigger value="strategy">Strategy</TabsTrigger>
                    <TabsTrigger value="monthly">Monthly</TabsTrigger>
                </TabsList>

                {/* Strategy Performance Tab */}
                <TabsContent value="strategy" className="space-y-4">
                    <Card className="border-none bg-slate-800/50 backdrop-blur">
                        <CardHeader>
                            <CardTitle className="text-lg text-slate-200">Win Rate by Strategy</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {Object.entries(strategyStats).map(([strategy, stats]) => (
                                <div
                                    key={strategy}
                                    className="p-4 rounded-lg bg-slate-700/50"
                                >
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="font-semibold text-slate-100">{strategy}</h3>
                                        <span className={`text-2xl font-bold ${stats.winRate >= 60 ? 'text-[#22c55e]' :
                                                stats.winRate >= 40 ? 'text-yellow-500' :
                                                    'text-[#ef4444]'
                                            }`}>
                                            {stats.winRate.toFixed(0)}%
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-slate-400">
                                            {stats.totalTrades} trades
                                        </span>
                                        <span className={`font-semibold ${stats.avgPnL >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]'
                                            }`}>
                                            Avg: {formatIDR(stats.avgPnL)}
                                        </span>
                                    </div>
                                    {/* Win Rate Bar */}
                                    <div className="mt-3 h-2 bg-slate-600 rounded-full overflow-hidden">
                                        <div
                                            className={`h-full ${stats.winRate >= 60 ? 'bg-[#22c55e]' :
                                                    stats.winRate >= 40 ? 'bg-yellow-500' :
                                                        'bg-[#ef4444]'
                                                }`}
                                            style={{ width: `${stats.winRate}%` }}
                                        />
                                    </div>
                                </div>
                            ))}

                            {trades.length === 0 && (
                                <p className="text-sm text-slate-400 text-center py-8">
                                    No trades yet. Start logging to see your strategy performance!
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Monthly Curve Tab */}
                <TabsContent value="monthly" className="space-y-4">
                    <Card className="border-none bg-slate-800/50 backdrop-blur">
                        <CardHeader>
                            <CardTitle className="text-lg text-slate-200">Monthly P&L Curve</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {dailyData.length > 0 ? (
                                <ResponsiveContainer width="100%" height={300}>
                                    <LineChart data={dailyData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                        <XAxis
                                            dataKey="date"
                                            stroke="#94a3b8"
                                            fontSize={12}
                                            tickFormatter={(value) => {
                                                const date = new Date(value);
                                                return `${date.getDate()}/${date.getMonth() + 1}`;
                                            }}
                                        />
                                        <YAxis
                                            stroke="#94a3b8"
                                            fontSize={12}
                                            tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: '#1e293b',
                                                border: '1px solid #475569',
                                                borderRadius: '8px',
                                                color: '#f1f5f9',
                                            }}
                                            formatter={(value: number) => formatIDR(value)}
                                            labelFormatter={(label) => {
                                                const date = new Date(label);
                                                return date.toLocaleDateString('id-ID', {
                                                    weekday: 'short',
                                                    month: 'short',
                                                    day: 'numeric'
                                                });
                                            }}
                                        />
                                        <ReferenceLine y={0} stroke="#64748b" strokeDasharray="3 3" />
                                        <Line
                                            type="monotone"
                                            dataKey="cumulativePnL"
                                            stroke="#22c55e"
                                            strokeWidth={3}
                                            dot={{ fill: '#22c55e', r: 4 }}
                                            activeDot={{ r: 6 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            ) : (
                                <p className="text-sm text-slate-400 text-center py-16">
                                    No data yet. Start trading to see your monthly curve!
                                </p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Summary Stats */}
                    {dailyData.length > 0 && (
                        <div className="grid grid-cols-2 gap-4">
                            <Card className="border-none bg-slate-800/50 backdrop-blur">
                                <CardContent className="pt-6">
                                    <p className="text-sm text-slate-400 mb-1">Total Trades</p>
                                    <p className="text-2xl font-bold text-slate-100">{trades.length}</p>
                                </CardContent>
                            </Card>
                            <Card className="border-none bg-slate-800/50 backdrop-blur">
                                <CardContent className="pt-6">
                                    <p className="text-sm text-slate-400 mb-1">Current P&L</p>
                                    <p className={`text-2xl font-bold ${dailyData[dailyData.length - 1].cumulativePnL >= 0
                                            ? 'text-[#22c55e]'
                                            : 'text-[#ef4444]'
                                        }`}>
                                        {formatIDR(dailyData[dailyData.length - 1].cumulativePnL)}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </TabsContent>
            </Tabs>
        </div>
    );
}
