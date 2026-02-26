import type { Metadata } from 'next';
import { Building2, CreditCard, Activity, ArrowUpRight, TrendingUp, Users } from 'lucide-react';

export const metadata: Metadata = { title: 'HQ Dashboard | Nexora HMS' };

export default function SuperDashboardPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Activity className="text-red-600" size={24} />
                        Global Webify HQ Dashboard
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">SaaS overview, metrics, and global health</p>
                </div>
            </div>

            {/* Top Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Total Hospitals', value: '142', change: '+12%', color: 'from-blue-500 to-blue-600', i: Building2 },
                    { label: 'Monthly Recurring Revenue', value: '₹14.2M', change: '+18%', color: 'from-emerald-500 to-emerald-600', i: TrendingUp },
                    { label: 'Active Subscriptions', value: '138', change: '+5%', color: 'from-purple-500 to-purple-600', i: CreditCard },
                    { label: 'Total Platform Users', value: '2.4M', change: '+22%', color: 'from-amber-500 to-amber-600', i: Users }
                ].map((s, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white shadow-inner`}>
                                <s.i size={18} />
                            </div>
                            <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                                <ArrowUpRight size={12} /> {s.change}
                            </span>
                        </div>
                        <div className="text-slate-500 text-sm font-medium mb-1">{s.label}</div>
                        <div className="text-2xl font-extrabold text-slate-900 tracking-tight">{s.value}</div>
                    </div>
                ))}
            </div>

            {/* Content Grids */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 hms-card p-6">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Building2 size={18} className="text-slate-400" /> Recently Onboarded Hospitals
                    </h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase tracking-wider">
                                    <th className="pb-3 font-semibold">Tenant</th>
                                    <th className="pb-3 font-semibold">Domain</th>
                                    <th className="pb-3 font-semibold">Plan</th>
                                    <th className="pb-3 font-semibold text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                {[
                                    { name: 'Apollo Health', domain: 'apollo.globalwebify.com', plan: 'Enterprise', status: 'Active' },
                                    { name: 'City Care Hospital', domain: 'citycare.globalwebify.com', plan: 'Pro', status: 'Provisioning' },
                                    { name: 'Sunrise Clinic', domain: 'api.sunrise.com', plan: 'Starter', status: 'Active' },
                                ].map((h, i) => (
                                    <tr key={i} className="border-b border-slate-50 hover:bg-slate-50">
                                        <td className="py-3 font-medium text-slate-900">{h.name}</td>
                                        <td className="py-3 text-blue-600 hover:underline cursor-pointer">{h.domain}</td>
                                        <td className="py-3 font-medium text-slate-600">{h.plan}</td>
                                        <td className="py-3 text-right">
                                            <span className={`badge ${h.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>{h.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="hms-card p-6">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Activity size={18} className="text-slate-400" /> System Metrics
                    </h3>
                    <div className="space-y-4">
                        {[
                            { label: 'API Gateway Uptime', val: '99.99%', color: 'text-emerald-500' },
                            { label: 'Database Shards', val: '14 Active', color: 'text-blue-500' },
                            { label: 'Avg Latency', val: '42ms', color: 'text-emerald-500' },
                            { label: 'Error Rate', val: '0.01%', color: 'text-amber-500' },
                        ].map((m, i) => (
                            <div key={i} className="flex justify-between items-center p-3 rounded-lg border border-slate-100 bg-slate-50">
                                <span className="text-sm font-medium text-slate-600">{m.label}</span>
                                <span className={`text-sm font-bold ${m.color}`}>{m.val}</span>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm transition-colors">
                        View Detailed Metrics
                    </button>
                </div>
            </div>
        </div>
    );
}
