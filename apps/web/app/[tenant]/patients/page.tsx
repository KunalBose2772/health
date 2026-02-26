import type { Metadata } from 'next';
import { Users, Search, Plus, Filter, MoreHorizontal, UserCheck, CalendarDays } from 'lucide-react';

export const metadata: Metadata = { title: 'Patients | Nexora HMS' };

interface PatientsPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function PatientsPage({ params }: PatientsPageProps) {
    const { tenant } = await params;

    const patients = [
        { id: 'PT-0102', name: 'Rajesh Kumar', gender: 'Male', age: 45, phone: '+91 98765 43210', lastVisit: '10 Feb 2026', status: 'Active' },
        { id: 'PT-0103', name: 'Priya Patel', gender: 'Female', age: 32, phone: '+91 91234 56789', lastVisit: '22 Feb 2026', status: 'Admitted' },
        { id: 'PT-0104', name: 'Arjun Singh', gender: 'Male', age: 28, phone: '+91 99887 76655', lastVisit: 'Today', status: 'In OPD' },
        { id: 'PT-0105', name: 'Meena Devi', gender: 'Female', age: 61, phone: '+91 98765 12345', lastVisit: '15 Jan 2026', status: 'Discharged' },
        { id: 'PT-0106', name: 'Sanjay Verma', gender: 'Male', age: 50, phone: '+91 99988 87776', lastVisit: '5 Feb 2026', status: 'Active' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Users className="text-blue-600" size={24} />
                        Patient Directory
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage and view all registered patients</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="btn btn-secondary text-sm flex-1 sm:flex-none justify-center">
                        <Filter size={16} /> Filters
                    </button>
                    <a href={`/${tenant}/patients/new`} className="btn btn-primary text-sm flex flex-1 sm:flex-none justify-center items-center gap-2">
                        <Plus size={16} /> Register Patient
                    </a>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Patients', value: '12,450', color: 'bg-blue-50 text-blue-700' },
                    { label: 'New This Month', value: '342', color: 'bg-emerald-50 text-emerald-700' },
                    { label: 'Active in OPD', value: '45', color: 'bg-amber-50 text-amber-700' },
                    { label: 'Currently Admitted', value: '12', color: 'bg-red-50 text-red-700' },
                ].map((stat, i) => (
                    <div key={i} className="hms-card p-4">
                        <div className="text-slate-500 text-xs mb-2">{stat.label}</div>
                        <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Main Table Card */}
            <div className="hms-card">
                <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="relative w-full md:w-96">
                        <input
                            type="text"
                            placeholder="Search by ID, Name, or Phone..."
                            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 outline-none transition-all"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    </div>
                    <div className="flex gap-2">
                        <button className="px-3 py-1.5 text-sm bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 font-medium transition-colors">Export CSV</button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="hms-table w-full">
                        <thead>
                            <tr>
                                <th>Patient ID</th>
                                <th>Name & Demographics</th>
                                <th>Contact details</th>
                                <th>Last Visit</th>
                                <th>Status</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {patients.map((p) => (
                                <tr key={p.id} className="cursor-pointer hover:bg-slate-50 transition-colors">
                                    <td className="font-medium text-blue-600">
                                        <a href={`/${tenant}/patients/${p.id}`}>{p.id}</a>
                                    </td>
                                    <td>
                                        <div className="font-semibold text-slate-800">{p.name}</div>
                                        <div className="text-xs text-slate-500">{p.age} yrs • {p.gender}</div>
                                    </td>
                                    <td className="text-slate-600 text-sm">{p.phone}</td>
                                    <td className="text-slate-600 text-sm">
                                        <div className="flex items-center gap-1.5">
                                            <CalendarDays size={13} className="text-slate-400" />
                                            {p.lastVisit}
                                        </div>
                                    </td>
                                    <td>
                                        <span className={`badge ${p.status === 'Active' ? 'badge-success' :
                                            p.status === 'Admitted' ? 'badge-error' :
                                                p.status === 'In OPD' ? 'badge-warning' : 'badge-neutral'
                                            }`}>
                                            {p.status}
                                        </span>
                                    </td>
                                    <td>
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Profile">
                                                <UserCheck size={16} />
                                            </button>
                                            <button className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg transition-colors" title="More Options">
                                                <MoreHorizontal size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination (Static UI) */}
                <div className="p-4 border-t border-slate-200 flex items-center justify-between text-sm text-slate-500">
                    <div>Showing 1 to 5 of 12,450 results</div>
                    <div className="flex gap-1">
                        <button className="px-3 py-1 border border-slate-200 rounded text-slate-400 cursor-not-allowed">Prev</button>
                        <button className="px-3 py-1 bg-blue-600 text-white rounded font-medium">1</button>
                        <button className="px-3 py-1 border border-slate-200 hover:bg-slate-50 rounded">2</button>
                        <button className="px-3 py-1 border border-slate-200 hover:bg-slate-50 rounded">3</button>
                        <span className="px-2 py-1">...</span>
                        <button className="px-3 py-1 border border-slate-200 hover:bg-slate-50 rounded">Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
