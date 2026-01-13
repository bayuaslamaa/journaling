'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Trade, Direction, Strategy, TradeResult } from '@/types/trade';
import { saveTrade } from '@/lib/storage';
import { Loader2 } from 'lucide-react';

interface TradeFormProps {
    disabled?: boolean;
}

const STRATEGIES: Strategy[] = [
    'Breakout',
    'Momentum (RSI/MA)',
    'Mean Reversion',
    'Scalping',
];

const RISK_REWARD_PRESETS = ['1:1', '1:2', '1:3'];

export function TradeForm({ disabled = false }: TradeFormProps) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        assetPair: '',
        direction: '' as Direction | '',
        strategy: '' as Strategy | '',
        confluence: '',
        result: '' as TradeResult | '',
        profitLoss: '',
        riskRewardRatio: '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (disabled) {
            alert('Trading is paused due to 3 consecutive losses. Please review your strategy.');
            return;
        }

        // Validation
        if (!formData.assetPair || !formData.direction || !formData.strategy || !formData.result || !formData.profitLoss || !formData.riskRewardRatio) {
            alert('Please fill in all required fields');
            return;
        }

        setIsSubmitting(true);

        try {
            const trade: Trade = {
                id: `trade-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                timestamp: new Date().toISOString(),
                assetPair: formData.assetPair.toUpperCase(),
                direction: formData.direction as Direction,
                strategy: formData.strategy as Strategy,
                confluence: formData.confluence,
                result: formData.result as TradeResult,
                profitLoss: parseFloat(formData.profitLoss),
                riskRewardRatio: formData.riskRewardRatio,
            };

            saveTrade(trade);

            // Reset form
            setFormData({
                assetPair: '',
                direction: '' as Direction | '',
                strategy: '' as Strategy | '',
                confluence: '',
                result: '' as TradeResult | '',
                profitLoss: '',
                riskRewardRatio: '',
            });

            // Navigate back to dashboard
            router.push('/');
        } catch (error) {
            console.error('Error saving trade:', error);
            alert('Failed to save trade. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="border-none bg-slate-800/50 backdrop-blur">
            <CardHeader>
                <CardTitle className="text-xl text-slate-200">Log New Trade</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Asset Pair */}
                    <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                            Asset Pair <span className="text-[#ef4444]">*</span>
                        </label>
                        <Input
                            placeholder="e.g., BTC/USDT"
                            value={formData.assetPair}
                            onChange={(e) => setFormData({ ...formData, assetPair: e.target.value })}
                            disabled={disabled || isSubmitting}
                            className="bg-slate-700 border-slate-600 text-slate-100 placeholder:text-slate-500"
                        />
                    </div>

                    {/* Direction - Pill Selector */}
                    <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                            Direction <span className="text-[#ef4444]">*</span>
                        </label>
                        <div className="flex gap-3">
                            <Button
                                type="button"
                                variant={formData.direction === 'long' ? 'default' : 'outline'}
                                className={`flex-1 h-12 text-base font-semibold ${formData.direction === 'long'
                                        ? 'bg-[#22c55e] hover:bg-[#22c55e]/90 text-white'
                                        : 'bg-slate-700 hover:bg-slate-600 text-slate-300 border-slate-600'
                                    }`}
                                onClick={() => setFormData({ ...formData, direction: 'long' })}
                                disabled={disabled || isSubmitting}
                            >
                                LONG
                            </Button>
                            <Button
                                type="button"
                                variant={formData.direction === 'short' ? 'default' : 'outline'}
                                className={`flex-1 h-12 text-base font-semibold ${formData.direction === 'short'
                                        ? 'bg-[#ef4444] hover:bg-[#ef4444]/90 text-white'
                                        : 'bg-slate-700 hover:bg-slate-600 text-slate-300 border-slate-600'
                                    }`}
                                onClick={() => setFormData({ ...formData, direction: 'short' })}
                                disabled={disabled || isSubmitting}
                            >
                                SHORT
                            </Button>
                        </div>
                    </div>

                    {/* Strategy */}
                    <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                            Strategy <span className="text-[#ef4444]">*</span>
                        </label>
                        <Select
                            value={formData.strategy}
                            onValueChange={(value) => setFormData({ ...formData, strategy: value as Strategy })}
                            disabled={disabled || isSubmitting}
                        >
                            <SelectTrigger className="bg-slate-700 border-slate-600 text-slate-100">
                                <SelectValue placeholder="Select strategy" />
                            </SelectTrigger>
                            <SelectContent>
                                {STRATEGIES.map((strategy) => (
                                    <SelectItem key={strategy} value={strategy}>
                                        {strategy}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Confluence/Reasoning */}
                    <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                            Confluence/Reasoning
                        </label>
                        <Textarea
                            placeholder="e.g., RSI > 60, Support Break, Volume Spike"
                            value={formData.confluence}
                            onChange={(e) => setFormData({ ...formData, confluence: e.target.value })}
                            disabled={disabled || isSubmitting}
                            className="bg-slate-700 border-slate-600 text-slate-100 placeholder:text-slate-500 min-h-[80px]"
                        />
                    </div>

                    {/* Result - Pill Selector */}
                    <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                            Result <span className="text-[#ef4444]">*</span>
                        </label>
                        <div className="flex gap-3">
                            <Button
                                type="button"
                                variant={formData.result === 'win' ? 'default' : 'outline'}
                                className={`flex-1 h-12 text-base font-semibold ${formData.result === 'win'
                                        ? 'bg-[#22c55e] hover:bg-[#22c55e]/90 text-white'
                                        : 'bg-slate-700 hover:bg-slate-600 text-slate-300 border-slate-600'
                                    }`}
                                onClick={() => setFormData({ ...formData, result: 'win' })}
                                disabled={disabled || isSubmitting}
                            >
                                WIN
                            </Button>
                            <Button
                                type="button"
                                variant={formData.result === 'loss' ? 'default' : 'outline'}
                                className={`flex-1 h-12 text-base font-semibold ${formData.result === 'loss'
                                        ? 'bg-[#ef4444] hover:bg-[#ef4444]/90 text-white'
                                        : 'bg-slate-700 hover:bg-slate-600 text-slate-300 border-slate-600'
                                    }`}
                                onClick={() => setFormData({ ...formData, result: 'loss' })}
                                disabled={disabled || isSubmitting}
                            >
                                LOSS
                            </Button>
                        </div>
                    </div>

                    {/* P&L Amount */}
                    <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                            P&L Amount (IDR) <span className="text-[#ef4444]">*</span>
                        </label>
                        <Input
                            type="number"
                            placeholder="e.g., 500000 or -300000"
                            value={formData.profitLoss}
                            onChange={(e) => setFormData({ ...formData, profitLoss: e.target.value })}
                            disabled={disabled || isSubmitting}
                            className="bg-slate-700 border-slate-600 text-slate-100 placeholder:text-slate-500"
                        />
                    </div>

                    {/* Risk/Reward Ratio */}
                    <div>
                        <label className="text-sm font-medium text-slate-300 mb-2 block">
                            Risk/Reward Ratio <span className="text-[#ef4444]">*</span>
                        </label>
                        <div className="flex gap-2 mb-2">
                            {RISK_REWARD_PRESETS.map((preset) => (
                                <Button
                                    key={preset}
                                    type="button"
                                    variant={formData.riskRewardRatio === preset ? 'default' : 'outline'}
                                    size="sm"
                                    onClick={() => setFormData({ ...formData, riskRewardRatio: preset })}
                                    disabled={disabled || isSubmitting}
                                    className={formData.riskRewardRatio === preset ? 'bg-blue-600 hover:bg-blue-700' : ''}
                                >
                                    {preset}
                                </Button>
                            ))}
                        </div>
                        <Input
                            placeholder="or enter custom (e.g., 1:2.5)"
                            value={formData.riskRewardRatio}
                            onChange={(e) => setFormData({ ...formData, riskRewardRatio: e.target.value })}
                            disabled={disabled || isSubmitting}
                            className="bg-slate-700 border-slate-600 text-slate-100 placeholder:text-slate-500"
                        />
                    </div>

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        disabled={disabled || isSubmitting}
                        className="w-full h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            'Save Trade'
                        )}
                    </Button>

                    {disabled && (
                        <p className="text-sm text-[#ef4444] text-center font-medium">
                            Trading paused due to 3 consecutive losses
                        </p>
                    )}
                </form>
            </CardContent>
        </Card>
    );
}
