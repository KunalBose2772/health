import type { Metadata } from 'next';
import { Building2, Plus } from 'lucide-react';

export const metadata: Metadata = { title: 'Departments | Nexora HMS' };

export default function DepartmentsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <Building2 className="text-slate-600" size={24} />
                        Departments
                    </h1>
                    <p className="text-slate-500 text-sm">Internal structures and clinics</p>
                </div>
                <button className="btn btn-primary text-sm flex gap-2"><Plus size={16} /> Add Department</button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {['Cardiology', 'Neurology', 'Orthopaedics', 'Pediatrics'].map((d) => (
                    <div key={d} className="hms-card p-4 hover:border-blue-400 transition-colors cursor-pointer border-t-4 border-t-blue-500">
                        <h3 className="font-bold text-slate-800">{d}</h3>
                        <p className="text-xs text-slate-500 mt-1">4 Doctors · 2 Wards</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
