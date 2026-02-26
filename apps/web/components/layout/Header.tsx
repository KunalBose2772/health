'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface HeaderProps {
    tenant: string;
}

export function Header({ tenant }: HeaderProps) {
    const pathname = usePathname();

    // Get current page name from path
    const segments = pathname.split('/').filter(Boolean);
    const currentPage = segments[segments.length - 1];
    const formattedPage = currentPage
        ? currentPage.charAt(0).toUpperCase() + currentPage.slice(1)
        : 'Dashboard';

    return (
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-sm border-b border-slate-200 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center gap-6">
                {/* Logo */}
                <div className="flex items-center">
                    <img src="/logo.png" alt="Nexora Logo" className="h-8 object-contain" />
                </div>

                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm">
                    <Link href={`/${tenant}/dashboard`} className="text-slate-400 hover:text-slate-600 transition-colors">
                        {tenant}
                    </Link>
                    <span className="text-slate-300">/</span>
                    <span className="text-slate-700 font-medium">{formattedPage}</span>
                </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-3">
                {/* Search */}
                <div className="relative hidden md:block">
                    <input
                        type="text"
                        placeholder="Search patients, invoices..."
                        className="pl-9 pr-4 py-2 text-sm bg-slate-100 border border-slate-200 rounded-xl w-64 outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                    />
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
                </div>

                {/* Notifications */}
                <button className="relative w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center transition-colors">
                    <span className="text-slate-600 text-sm">🔔</span>
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                {/* Help */}
                <button className="w-9 h-9 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center justify-center transition-colors">
                    <span className="text-slate-600 text-sm">❓</span>
                </button>

                {/* Avatar */}
                <div className="flex items-center gap-2 cursor-pointer group">
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-md">
                        A
                    </div>
                    <div className="hidden md:block">
                        <div className="text-sm font-medium text-slate-800 leading-tight">Admin</div>
                        <div className="text-xs text-slate-400 leading-tight">Administrator</div>
                    </div>
                </div>
            </div>
        </header>
    );
}
