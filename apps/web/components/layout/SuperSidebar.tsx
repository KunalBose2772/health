'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard, Building2, CreditCard, Users, Settings, LogOut, ChevronRight, Activity, ShieldAlert
} from 'lucide-react';

const navItems = [
    {
        group: 'HQ OVERVIEW',
        items: [
            { label: 'Dashboard', icon: LayoutDashboard, path: 'dashboard' },
        ],
    },
    {
        group: 'TENANT MANAGEMENT',
        items: [
            { label: 'Hospitals (Tenants)', icon: Building2, path: 'tenants' },
            { label: 'Subscriptions', icon: CreditCard, path: 'subscriptions' },
        ],
    },
    {
        group: 'PARTNERS',
        items: [
            { label: 'Resellers', icon: Users, path: 'resellers' },
        ],
    },
    {
        group: 'SYSTEM',
        items: [
            { label: 'System Health', icon: Activity, path: 'health' },
            { label: 'Global Settings', icon: Settings, path: 'settings' },
        ],
    },
];

export function SuperSidebar() {
    const pathname = usePathname();

    return (
        <aside
            className="fixed left-0 top-0 bottom-0 w-[260px] flex flex-col z-50 bg-slate-900"
        >
            {/* Logo */}
            <div className="px-5 py-5 border-b border-white/10">
                <Link href="/super/dashboard" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 bg-red-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-red-500/30">
                        <ShieldAlert size={18} />
                    </div>
                    <div>
                        <div className="text-white font-bold text-sm leading-tight">HQ Control Panel</div>
                        <div className="text-slate-400 text-xs text-red-400 font-medium">SUPER ADMIN</div>
                    </div>
                </Link>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4 overflow-y-auto scrollbar-thin">
                {navItems.map((section) => (
                    <div key={section.group} className="mb-4">
                        <div className="px-5 py-1.5 text-[10px] font-semibold text-slate-500 tracking-widest uppercase">
                            {section.group}
                        </div>
                        {section.items.map((item) => {
                            const href = `/super/${item.path}`;
                            const isActive = pathname.startsWith(href);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    href={href}
                                    className={`flex items-center gap-3 mx-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 mb-0.5 group ${isActive
                                        ? 'bg-red-600 text-white shadow-lg shadow-red-500/20'
                                        : 'text-slate-400 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <Icon size={16} className="shrink-0" />
                                    {item.label}
                                    {isActive && (
                                        <ChevronRight size={12} className="ml-auto opacity-60" />
                                    )}
                                </Link>
                            );
                        })}
                    </div>
                ))}
            </nav>

            {/* Bottom User Section */}
            <div className="border-t border-white/10 p-4">
                <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-rose-600 flex items-center justify-center text-white text-sm font-bold shrink-0">
                        SA
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-white text-sm font-medium truncate">System Admin</div>
                        <div className="text-slate-400 text-xs truncate">super@globalwebify.com</div>
                    </div>
                    <Link href="/login" className="text-slate-500 hover:text-red-400 transition-colors" title="Logout">
                        <LogOut size={15} />
                    </Link>
                </div>
            </div>
        </aside>
    );
}
