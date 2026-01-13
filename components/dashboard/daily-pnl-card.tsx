'use client';

import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { formatIDR } from '@/lib/analytics';

interface DailyPnLCardProps {
    amount: number;
}

export function DailyPnLCard({ amount }: DailyPnLCardProps) {
    const isProfit = amount >= 0;

    return (
        <Card className="border-none bg-slate-800/50 backdrop-blur">
            <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-slate-400 mb-1">Today&apos;s P&L</p>
                        <p className={`text-3xl font-bold ${isProfit ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
                            {formatIDR(amount)}
                        </p>
                    </div>
                    <div className={`p-3 rounded-full ${isProfit ? 'bg-[#22c55e]/10' : 'bg-[#ef4444]/10'}`}>
                        {isProfit ? (
                            <TrendingUp className="w-8 h-8 text-[#22c55e]" />
                        ) : (
                            <TrendingDown className="w-8 h-8 text-[#ef4444]" />
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
