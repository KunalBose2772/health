import type { Metadata } from 'next';
import { CreditCard, Search, Plus, Filter, Receipt, Stethoscope, BriefcaseMedical } from 'lucide-react';

export const metadata: Metadata = { title: 'Billing & Finance | Nexora HMS' };

interface BillingPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function BillingPage({ params }: BillingPageProps) {
    const { tenant } = await params;

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <CreditCard className="text-blue-600" size={24} />
                        Billing & Finance
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage OPD/IPD invoices, insurance, and transactions</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="btn btn-secondary text-sm flex-1 sm:flex-none justify-center">
                        <Filter size={16} /> Filter Invoices
                    </button>
                    <button className="btn bg-blue-600 hover:bg-blue-700 text-white text-sm flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-xl transition-all shadow-md shadow-blue-500/20 font-medium px-4 py-2">
                        <Plus size={16} /> Create Invoice
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Today\'s Collection', value: '₹42,500', color: 'bg-blue-50 text-blue-700' },
                    { label: 'Pending Dues', value: '₹18,200', color: 'bg-red-50 text-red-700' },
                    { label: 'Invoices Created', value: '142', color: 'bg-emerald-50 text-emerald-700' },
                    { label: 'Insurance Claims', value: '₹1.2L', color: 'bg-purple-50 text-purple-700' },
                ].map((stat, i) => (
                    <div key={i} className="hms-card p-4">
                        <div className="text-slate-500 text-xs mb-2">{stat.label}</div>
                        <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Invoices List */}
            <div className="hms-card">
                <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="relative w-full md:w-96">
                        <input
                            type="text"
                            placeholder="Search by Invoice #, Patient..."
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 outline-none transition-all"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    </div>
                    <div className="flex gap-2">
                        <button className="px-3 py-1.5 text-sm bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 font-medium transition-colors">Export Tally</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="hms-table w-full">
                        <thead>
                            <tr>
                                <th>Invoice #</th>
                                <th>Patient Name</th>
                                <th>Type</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { id: 'INV-2026-001', name: 'Rajesh Kumar', type: 'OPD Consult', amount: '₹1,500', status: 'Paid' },
                                { id: 'INV-2026-002', name: 'Priya Patel', type: 'IPD Admis.', amount: '₹45,000', status: 'Partially Paid' },
                                { id: 'INV-2026-003', name: 'Arjun Singh', type: 'Pharmacy', amount: '₹850', status: 'Paid' },
                                { id: 'INV-2026-004', name: 'Sanjay Verma', type: 'Lab Test', amount: '₹3,200', status: 'Unpaid' },
                            ].map((inv) => (
                                <tr key={inv.id} className="cursor-pointer hover:bg-slate-50 transition-colors">
                                    <td className="font-medium text-blue-600">{inv.id}</td>
                                    <td className="font-semibold text-slate-800">{inv.name}</td>
                                    <td className="text-slate-600">
                                        <div className="flex items-center gap-1.5 text-sm">
                                            {inv.type.includes('OPD') ? <Stethoscope size={14} className="text-emerald-500" /> :
                                                inv.type.includes('IPD') ? <BriefcaseMedical size={14} className="text-blue-500" /> : <Receipt size={14} className="text-slate-400" />}
                                            {inv.type}
                                        </div>
                                    </td>
                                    <td className="font-semibold">{inv.amount}</td>
                                    <td>
                                        <span className={`badge ${inv.status === 'Paid' ? 'badge-success' :
                                                inv.status === 'Unpaid' ? 'badge-error' : 'badge-warning'
                                            }`}>
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="text-right">
                                        <button className="text-sm font-medium text-blue-600 hover:text-blue-800 transition-colors">View Bill</button>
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
