'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, PlusCircle, BarChart3 } from 'lucide-react';

export function BottomNav() {
    const pathname = usePathname();

    const navItems = [
        { icon: Home, label: 'Dashboard', href: '/' },
        { icon: PlusCircle, label: 'Add Trade', href: '/add-trade' },
        { icon: BarChart3, label: 'Analytics', href: '/analytics' },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-lg border-t border-slate-700 safe-area-inset-bottom z-50">
            <div className="max-w-lg mx-auto px-4">
                <div className="flex items-center justify-around h-16">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg transition-all ${isActive
                                        ? 'text-[#22c55e]'
                                        : 'text-slate-400 hover:text-slate-200'
                                    }`}
                            >
                                <Icon
                                    className={`${item.href === '/add-trade' ? 'w-7 h-7' : 'w-6 h-6'
                                        }`}
                                    strokeWidth={isActive ? 2.5 : 2}
                                />
                                <span className={`text-xs font-medium ${isActive ? 'font-semibold' : ''}`}>
                                    {item.label}
                                </span>
                                {isActive && (
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#22c55e] rounded-t-full" />
                                )}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
