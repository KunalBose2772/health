import type { Metadata } from 'next';
import { CreditCard, Banknote, RefreshCw } from 'lucide-react';

export const metadata: Metadata = { title: 'Subscriptions | Nexora HMS' };

export default function SuperSubscriptionsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="text-emerald-600" size={24} />
                Subscriptions & Billing
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { l: 'MRR', v: '₹14.2M' },
                    { l: 'ARR', v: '₹170.4M' },
                    { l: 'Churn Rate', v: '0.8%' },
                ].map((s, i) => (
                    <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-2">{s.l}</div>
                        <div className="text-3xl font-extrabold text-slate-900">{s.v}</div>
                    </div>
                ))}
            </div>

            <div className="hms-card p-12 flex flex-col items-center justify-center text-slate-500 text-center border-dashed border-2">
                <Banknote size={48} className="text-emerald-300 mb-4" />
                <h3 className="text-lg font-bold text-slate-700 mb-2">Automated Billing System</h3>
                <p className="max-w-md text-sm mb-6">Razorpay integration for automated SaaS subscription debiting is under development in Phase 2.</p>
                <button className="btn bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium">
                    <RefreshCw size={14} className="inline mr-2" /> Sync Payment Gateway manually
                </button>
            </div>
        </div>
    );
}
