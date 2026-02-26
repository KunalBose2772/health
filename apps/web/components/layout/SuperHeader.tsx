'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bell, ShieldAlert, ChevronRight } from 'lucide-react';

export function SuperHeader() {
    const pathname = usePathname();

    const segments = pathname.split('/').filter(Boolean);
    const currentPage = segments[segments.length - 1];
    const formattedPage = currentPage
        ? currentPage.charAt(0).toUpperCase() + currentPage.slice(1)
        : 'Dashboard';

    return (
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-red-100 px-8 py-4 flex items-center justify-between shadow-sm shadow-red-500/5">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-sm">
                    <Link href="/super/dashboard" className="text-slate-400 hover:text-red-600 transition-colors font-semibold">
                        GlobalWebify HQ
                    </Link>
                    <ChevronRight size={13} className="text-slate-300" />
                    <span className="text-slate-700 font-medium">{formattedPage}</span>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <div className="relative hidden md:block">
                    <input
                        type="text"
                        placeholder="Search hospitals or users..."
                        className="pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl w-64 outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 transition-all"
                    />
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                </div>

                <div className="flex items-center gap-1.5 bg-red-50 text-red-700 px-3 py-1.5 rounded-lg border border-red-100 text-xs font-bold shadow-inner">
                    <ShieldAlert size={14} /> LIVE ENVIRONMENT
                </div>

                <button className="relative w-9 h-9 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl flex items-center justify-center transition-colors">
                    <Bell size={16} className="text-slate-600" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>
            </div>
        </header>
    );
}
