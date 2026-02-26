import type { Metadata } from 'next';
import { Building2, Search, Plus, List } from 'lucide-react';

export const metadata: Metadata = { title: 'Tenants | Nexora HMS' };

export default function SuperTenantsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Building2 className="text-blue-600" size={24} />
                        Tenant Management
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage hospital accounts and database provisioning</p>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                    <button className="btn bg-blue-600 hover:bg-blue-700 text-white flex gap-2 w-full sm:w-auto justify-center text-sm font-medium shadow-md">
                        <Plus size={16} /> Provision New Tenant
                    </button>
                </div>
            </div>

            <div className="hms-card">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <div className="relative w-full md:w-96">
                        <input
                            type="text"
                            placeholder="Search tenants by name, domain, slug..."
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 outline-none transition-all bg-slate-50 uppercase placeholder-normal placeholder:normal-case font-mono"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    </div>
                    <button className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg"><List size={18} /></button>
                </div>
                <div className="overflow-x-auto">
                    <table className="hms-table w-full">
                        <thead>
                            <tr>
                                <th>Tenant ID / Slug</th>
                                <th>Hospital Name</th>
                                <th>Database Host</th>
                                <th>Plan</th>
                                <th>Status</th>
                                <th className="text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { slug: 'apollo', name: 'Apollo Multi-Speciality', db: 'aws-mumbai-sh-1.core', plan: 'Enterprise', stat: 'Active' },
                                { slug: 'citycare', name: 'City Care Hospital', db: 'aws-mumbai-sh-2.core', plan: 'Pro', stat: 'Active' },
                                { slug: 'demo', name: 'Demo Hospital', db: 'localhost', plan: 'Developer', stat: 'Active' },
                                { slug: 'suspended-hosp', name: 'St. Mary Clinics', db: 'aws-mumb-sh-2.core', plan: 'Starter', stat: 'Suspended' },
                            ].map((t) => (
                                <tr key={t.slug} className="hover:bg-slate-50">
                                    <td className="font-mono text-sm font-bold text-slate-700">{t.slug}</td>
                                    <td className="font-semibold text-slate-900">{t.name}</td>
                                    <td className="text-xs text-slate-500 font-mono">{t.db}</td>
                                    <td className="font-medium text-purple-600 text-sm">{t.plan}</td>
                                    <td>
                                        <span className={`badge ${t.stat === 'Active' ? 'badge-success' : 'badge-error'}`}>{t.stat}</span>
                                    </td>
                                    <td className="text-right">
                                        <button className="text-sm text-blue-600 hover:underline font-medium">Manage</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
