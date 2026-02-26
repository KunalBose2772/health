import type { Metadata } from 'next';
import { BarChart3, LineChart, PieChart } from 'lucide-react';

export const metadata: Metadata = { title: 'Reports | Nexora HMS' };

export default function ReportsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <BarChart3 className="text-blue-600" size={24} />
                        Reports & Analytics
                    </h1>
                    <p className="text-slate-500 text-sm">Visualize hospital performance</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="hms-card p-6 h-64 flex flex-col justify-center items-center text-slate-400 bg-slate-50">
                    <LineChart size={40} className="mb-2 text-blue-300" /> Revenue Trends (Next Release)
                </div>
                <div className="hms-card p-6 h-64 flex flex-col justify-center items-center text-slate-400 bg-slate-50">
                    <PieChart size={40} className="mb-2 text-emerald-300" /> Outpatient Demographic Breakdown
                </div>
            </div>
        </div>
    );
}
