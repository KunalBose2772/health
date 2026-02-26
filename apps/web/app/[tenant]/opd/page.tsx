import type { Metadata } from 'next';
import { Stethoscope, Search, Plus, Filter, Users, Activity } from 'lucide-react';

export const metadata: Metadata = { title: 'OPD | Nexora HMS' };

interface OPDPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function OPDPage({ params }: OPDPageProps) {
    const { tenant } = await params;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Stethoscope className="text-teal-600" size={24} />
                        Outpatient Department (OPD)
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage doctor consultations, queue, and prescriptions</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="btn bg-teal-600 hover:bg-teal-700 text-white text-sm flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-xl transition-all shadow-md shadow-teal-500/20 font-medium px-4 py-2">
                        <Plus size={16} /> New Consultation
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Doctor Queue */}
                <div className="md:col-span-2 hms-card p-6">
                    <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><Activity size={18} className="text-teal-500" /> Active Queue (Dr. Sharma)</h3>
                    <div className="space-y-4">
                        {[
                            { tk: 'T-45', name: 'Rajesh Kumar', status: 'In Consult', time: '10:15 Mins' },
                            { tk: 'T-46', name: 'Arjun Singh', status: 'Waiting', time: 'Next' },
                            { tk: 'T-47', name: 'Meena Devi', status: 'Waiting', time: '3rd' },
                        ].map((p, i) => (
                            <div key={i} className={`flex items-center justify-between p-4 rounded-xl border ${p.status === 'In Consult' ? 'bg-teal-50 border-teal-200' : 'bg-slate-50 border-slate-200'}`}>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-white rounded-lg border border-slate-200 flex flex-col items-center justify-center font-bold text-slate-700 font-mono shadow-sm">{p.tk}</div>
                                    <div>
                                        <div className="font-bold text-slate-900">{p.name}</div>
                                        <div className={`text-xs font-semibold ${p.status === 'In Consult' ? 'text-teal-600' : 'text-amber-500'}`}>{p.status}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-sm font-medium text-slate-600">{p.time}</div>
                                    {p.status === 'In Consult' && <button className="mt-1 text-xs px-3 py-1 bg-teal-600 text-white rounded font-medium">Open EMR</button>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Summary */}
                <div className="hms-card p-6 bg-slate-900 text-white">
                    <h3 className="font-semibold text-white mb-6 flex items-center gap-2"><Users size={18} className="text-slate-400" /> OPD Overview</h3>
                    <div className="space-y-6">
                        <div>
                            <div className="text-slate-400 text-sm mb-1">Total Checked-In</div>
                            <div className="text-3xl font-bold">142</div>
                        </div>
                        <div>
                            <div className="text-slate-400 text-sm mb-1">Total Consulted</div>
                            <div className="text-3xl font-bold text-teal-400">85</div>
                        </div>
                        <div>
                            <div className="text-slate-400 text-sm mb-1">Current Wait Time (Avg)</div>
                            <div className="text-3xl font-bold text-amber-400">24 mins</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
