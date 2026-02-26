'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

interface SidebarProps {
    tenant: string;
}

const navItems = [
    {
        group: 'OVERVIEW',
        items: [
            { label: 'Dashboard', icon: '🏠', path: 'dashboard' },
        ],
    },
    {
        group: 'CLINICAL',
        items: [
            { label: 'Patients', icon: '👥', path: 'patients' },
            { label: 'Appointments', icon: '📅', path: 'appointments' },
            { label: 'OPD', icon: '🩺', path: 'opd' },
            { label: 'IPD', icon: '🛏️', path: 'ipd' },
            { label: 'Laboratory', icon: '🧪', path: 'laboratory' },
            { label: 'Pharmacy', icon: '💊', path: 'pharmacy' },
        ],
    },
    {
        group: 'FINANCE',
        items: [
            { label: 'Billing', icon: '💰', path: 'billing' },
            { label: 'Reports', icon: '📊', path: 'reports' },
        ],
    },
    {
        group: 'ADMIN',
        items: [
            { label: 'HR & Staff', icon: '👔', path: 'hr' },
            { label: 'Departments', icon: '🏢', path: 'departments' },
            { label: 'CMS', icon: '🌐', path: 'cms' },
            { label: 'Settings', icon: '⚙️', path: 'settings' },
        ],
    },
];

export function Sidebar({ tenant }: SidebarProps) {
    const pathname = usePathname();

    return (
        <aside
            className="fixed left-0 top-0 bottom-0 w-[260px] flex flex-col z-50"
            style={{ background: 'var(--sidebar-bg)' }}
        >
            {/* Logo */}
            <div className="px-5 py-5 border-b border-white/10">
                <Link href={`/${tenant}/dashboard`} className="flex items-center gap-3 group">
                    <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-blue-500/30">
                        GW
                    </div>
                    <div>
                        <div className="text-white font-bold text-sm leading-tight">Global Webify</div>
                        <div className="text-slate-400 text-xs">{tenant} · HMS</div>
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
                            const href = `/${tenant}/${item.path}`;
                            const isActive = pathname.startsWith(href);
                            return (
                                <Link
                                    key={item.path}
                                    href={href}
                                    className={`flex items-center gap-3 mx-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 mb-0.5 group ${isActive
                                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                                            : 'text-slate-400 hover:text-white hover:bg-white/10'
                                        }`}
                                >
                                    <span className={`text-base transition-transform group-hover:scale-110 ${isActive ? '' : ''}`}>
                                        {item.icon}
                                    </span>
                                    {item.label}
                                    {isActive && (
                                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/60"></span>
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
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                        A
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-white text-sm font-medium truncate">Admin User</div>
                        <div className="text-slate-400 text-xs truncate">admin@hospital.com</div>
                    </div>
                    <button className="text-slate-500 hover:text-red-400 transition-colors text-xs" title="Logout">
                        🚪
                    </button>
                </div>

                {/* System status */}
                <div className="mt-2 flex items-center gap-2 px-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot"></span>
                    <span className="text-xs text-slate-500">System Online</span>
                </div>
            </div>
        </aside>
    );
}
