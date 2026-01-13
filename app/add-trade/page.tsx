'use client';

import { useEffect, useState } from 'react';
import { getTrades } from '@/lib/storage';
import { shouldStopTrading } from '@/lib/analytics';
import { TradeForm } from '@/components/forms/trade-form';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function AddTradePage() {
    const router = useRouter();
    const [isTradingDisabled, setIsTradingDisabled] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const trades = getTrades();
        const disabled = shouldStopTrading(trades);
        setIsTradingDisabled(disabled);
    }, []);

    if (!mounted) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-slate-400">Loading...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-4">
            {/* Header */}
            <div className="flex items-center gap-3 pt-4 pb-6">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => router.push('/')}
                    className="text-slate-400 hover:text-slate-100"
                >
                    <ArrowLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-2xl font-bold text-slate-100">
                    Add Trade
                </h1>
            </div>

            {/* Trade Form */}
            <TradeForm disabled={isTradingDisabled} />
        </div>
    );
}
