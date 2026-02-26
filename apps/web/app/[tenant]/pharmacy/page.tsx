import type { Metadata } from 'next';
import { Pill, Search, Plus, Filter, PackageOpen, AlertTriangle } from 'lucide-react';

export const metadata: Metadata = { title: 'Pharmacy | Nexora HMS' };

interface PharmacyPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function PharmacyPage({ params }: PharmacyPageProps) {
    const { tenant } = await params;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Pill className="text-purple-600" size={24} />
                        Pharmacy
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage medicines, stock, and pharmacy billing</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="btn btn-secondary text-sm flex-1 sm:flex-none justify-center">
                        <Filter size={16} /> Filter Stock
                    </button>
                    <button className="btn bg-purple-600 hover:bg-purple-700 text-white text-sm flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-xl transition-all shadow-md shadow-purple-500/20 font-medium px-4 py-2">
                        <Plus size={16} /> New Sale
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Medicines in Stock', value: '4,102', color: 'bg-purple-50 text-purple-700' },
                    { label: 'Sales Today', value: '₹14,500', color: 'bg-emerald-50 text-emerald-700' },
                    { label: 'Low Stock Items', value: '18', color: 'bg-amber-50 text-amber-700' },
                    { label: 'Expiring Soon', value: '5', color: 'bg-red-50 text-red-700' },
                ].map((stat, i) => (
                    <div key={i} className="hms-card p-4">
                        <div className="text-slate-500 text-xs mb-2">{stat.label}</div>
                        <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Main Content Area */}
            <div className="hms-card p-12 text-center text-slate-500 flex flex-col items-center justify-center min-h-[400px]">
                <PackageOpen size={48} className="text-slate-200 mb-4" />
                <h2 className="text-lg font-semibold text-slate-700 mb-2">Pharmacy Module (Coming Soon)</h2>
                <p className="max-w-md text-sm leading-relaxed mb-6">
                    This module is currently being built in Phase 1. It will include inventory management, batch tracking, expiry alerts, and GST billing.
                </p>
                <div className="flex items-center gap-2 bg-amber-50 text-amber-700 border border-amber-200 px-4 py-2 rounded-lg text-sm font-medium">
                    <AlertTriangle size={16} /> Development in progress
                </div>
            </div>
        </div>
    );
}
