'use client';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

interface StopTradingAlertProps {
    consecutiveLosses: number;
}

export function StopTradingAlert({ consecutiveLosses }: StopTradingAlertProps) {
    if (consecutiveLosses < 3) return null;

    return (
        <Alert className="border-[#ef4444] bg-[#ef4444]/10 backdrop-blur">
            <AlertTriangle className="h-5 w-5 text-[#ef4444]" />
            <AlertTitle className="text-[#ef4444] font-bold text-lg">
                STOP TRADING FOR TODAY
            </AlertTitle>
            <AlertDescription className="text-slate-200 mt-2">
                You&apos;ve hit {consecutiveLosses} consecutive losses. Take a break and review your mental state.
                Your discipline is what separates you from losing traders.
            </AlertDescription>
        </Alert>
    );
}
