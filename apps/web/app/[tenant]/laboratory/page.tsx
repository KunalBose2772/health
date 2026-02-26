import type { Metadata } from 'next';
import { FlaskConical, Search, Plus, Filter, FileText } from 'lucide-react';

export const metadata: Metadata = { title: 'Laboratory | Nexora HMS' };

interface LabPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function LaboratoryPage({ params }: LabPageProps) {
    const { tenant } = await params;

    const tests = [
        { id: 'L-101', pt: 'Rajesh Kumar', doc: 'Dr. Sharma', test: 'Complete Blood Count', stat: 'Pending Sample', time: '10:15 AM' },
        { id: 'L-102', pt: 'Priya Patel', doc: 'Dr. Verma', test: 'Lipid Profile', stat: 'Processing', time: '09:30 AM' },
        { id: 'L-103', pt: 'Arjun Singh', doc: 'Dr. Iyer', test: 'HbA1c', stat: 'Report Ready', time: 'Yesterday' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <FlaskConical className="text-cyan-600" size={24} />
                        Laboratory Module
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage lab orders, processing, and PDF reports</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="btn bg-cyan-600 hover:bg-cyan-700 text-white flex gap-2 rounded-xl py-2 px-4 text-sm font-medium shadow-md shadow-cyan-500/20">
                        <Plus size={16} /> New Lab Order
                    </button>
                </div>
            </div>

            <div className="hms-card overflow-hidden">
                <table className="hms-table w-full text-left">
                    <thead className="bg-slate-50 border-b border-slate-200">
                        <tr>
                            <th className="p-4 text-xs font-semibold text-slate-500">Order ID</th>
                            <th className="p-4 text-xs font-semibold text-slate-500">Patient</th>
                            <th className="p-4 text-xs font-semibold text-slate-500">Test details</th>
                            <th className="p-4 text-xs font-semibold text-slate-500">Status</th>
                            <th className="p-4 text-xs font-semibold text-slate-500">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tests.map((t, i) => (
                            <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                                <td className="p-4 font-bold text-cyan-600">{t.id}</td>
                                <td className="p-4">
                                    <div className="font-semibold text-slate-800">{t.pt}</div>
                                    <div className="text-xs text-slate-500">By {t.doc}</div>
                                </td>
                                <td className="p-4 font-medium">{t.test}</td>
                                <td className="p-4">
                                    <span className={`badge ${t.stat === 'Report Ready' ? 'badge-success' :
                                            t.stat === 'Processing' ? 'badge-info' : 'badge-warning'
                                        }`}>{t.stat}</span>
                                </td>
                                <td className="p-4">
                                    {t.stat === 'Report Ready' ? (
                                        <button className="text-cyan-600 text-sm font-semibold flex items-center gap-1"><FileText size={14} /> View PDF</button>
                                    ) : (
                                        <button className="text-slate-500 hover:text-cyan-600 transition-colors text-sm font-semibold">Update Status</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
