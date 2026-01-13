'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { formatIDR } from '@/lib/analytics';

interface ConsistencyMeterProps {
    currentPnL: number;
    targetPnL: number;
}

export function ConsistencyMeter({ currentPnL, targetPnL }: ConsistencyMeterProps) {
    const percentage = targetPnL > 0 ? Math.min((currentPnL / targetPnL) * 100, 100) : 0;
    const isOnTrack = percentage >= 50;

    return (
        <Card className="border-none bg-slate-800/50 backdrop-blur">
            <CardHeader className="pb-3">
                <CardTitle className="text-lg text-slate-200">Monthly Consistency Meter</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    <Progress
                        value={percentage}
                        className="h-3"
                    />
                    <div className="flex items-center justify-between text-sm">
                        <span className={`font-semibold ${isOnTrack ? 'text-[#22c55e]' : 'text-[#ef4444]'}`}>
                            {percentage.toFixed(1)}%
                        </span>
                        <span className="text-slate-400">
                            {formatIDR(currentPnL)} / {formatIDR(targetPnL)}
                        </span>
                    </div>
                    {percentage >= 100 && (
                        <p className="text-sm text-[#22c55e] font-medium">
                            🎉 Target achieved! Keep the consistency going!
                        </p>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
