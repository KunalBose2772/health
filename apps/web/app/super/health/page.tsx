import type { Metadata } from 'next';
import { Activity, Server, Database, Shield } from 'lucide-react';

export const metadata: Metadata = { title: 'System Health | Nexora HMS' };

export default function SuperHealthPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Activity className="text-red-600" size={24} />
                System Health Monitoring
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'API Servers', status: 'Healthy', val: '4 Nodes', Icon: Server, c: 'text-emerald-500', bg: 'bg-emerald-50' },
                    { label: 'Database Cluster', status: 'Healthy', val: '2/2 Synced', Icon: Database, c: 'text-emerald-500', bg: 'bg-emerald-50' },
                    { label: 'Web Firewall', status: 'Active', val: '0 Threats', Icon: Shield, c: 'text-emerald-500', bg: 'bg-emerald-50' },
                ].map((n, i) => (
                    <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col">
                        <div className="flex justify-between items-start mb-4">
                            <n.Icon className="text-slate-400" size={24} />
                            <span className={`px-2 py-1 ${n.bg} ${n.c} text-xs font-bold rounded-lg uppercase tracking-wider`}>{n.status}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">{n.label}</h3>
                        <div className="text-slate-500 text-sm mt-1">{n.val}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
