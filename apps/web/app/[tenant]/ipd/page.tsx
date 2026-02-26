import type { Metadata } from 'next';
import { BedDouble, Plus, LayoutGrid, List } from 'lucide-react';

export const metadata: Metadata = { title: 'IPD | Nexora HMS' };

interface IPDPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function IPDPage({ params }: IPDPageProps) {
    const { tenant } = await params;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <BedDouble className="text-red-600" size={24} />
                        Inpatient Department (IPD)
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage ward beds, admissions, and discharges</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="btn bg-red-600 hover:bg-red-700 text-white flex gap-2 rounded-xl py-2 px-4 text-sm font-medium shadow-md shadow-red-500/20">
                        <Plus size={16} /> Admit Patient
                    </button>
                </div>
            </div>

            <div className="hms-card p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-semibold text-slate-800">Bed Allocation Grid</h3>
                    <div className="flex bg-slate-100 p-1 rounded-lg">
                        <button className="p-1.5 text-slate-800 bg-white shadow-sm rounded-md"><LayoutGrid size={16} /></button>
                        <button className="p-1.5 text-slate-500 hover:text-slate-800 rounded-md"><List size={16} /></button>
                    </div>
                </div>

                {['ICU Ward', 'General Male', 'Private Rooms'].map((ward, wi) => (
                    <div key={wi} className="mb-8 last:mb-0">
                        <h4 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4 border-b border-slate-100 pb-2">{ward}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                            {[1, 2, 3, 4, 5, 6].map((bed) => {
                                const isOccupied = Math.random() > 0.4;
                                return (
                                    <div key={bed} className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${isOccupied ? 'border-red-200 bg-red-50 hover:bg-red-100' : 'border-slate-100 bg-white hover:border-emerald-200'}`}>
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="font-bold text-slate-700">B-{wi + 1}0{bed}</span>
                                            <div className={`w-2 h-2 rounded-full ${isOccupied ? 'bg-red-500' : 'bg-emerald-500'}`} />
                                        </div>
                                        {isOccupied ? (
                                            <div>
                                                <div className="text-xs font-semibold text-slate-800 truncate">Patient Name</div>
                                                <div className="text-[10px] text-slate-500">Dr. Sharma</div>
                                            </div>
                                        ) : (
                                            <div className="text-xs text-emerald-600 font-medium">Available</div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
