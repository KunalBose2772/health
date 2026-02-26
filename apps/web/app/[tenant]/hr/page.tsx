import type { Metadata } from 'next';
import { UserCog, Plus, UsersRound, CalendarCheck, Coins } from 'lucide-react';

export const metadata: Metadata = { title: 'HR & Staff | Nexora HMS' };

interface HRPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function HRPage({ params }: HRPageProps) {
    const { tenant } = await params;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <UserCog className="text-indigo-600" size={24} />
                        Human Resources
                    </h1>
                    <p className="text-slate-500 text-sm">Staff roster, roles, attendance, and payroll</p>
                </div>
                <button className="btn bg-indigo-600 hover:bg-indigo-700 text-white flex gap-2 rounded-xl py-2 px-4 shadow-md shadow-indigo-500/20 text-sm font-medium">
                    <Plus size={16} /> Add Staff Member
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { title: 'Staff Directory', count: '142', icon: UsersRound, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { title: 'Attendance Today', count: '94%', icon: CalendarCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { title: 'Payroll Processing', count: '2 Days', icon: Coins, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((c, i) => (
                    <div key={i} className="hms-card p-6 flex items-center gap-4 hover:shadow-md transition-shadow cursor-pointer">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${c.bg} ${c.color}`}>
                            <c.icon size={28} />
                        </div>
                        <div>
                            <div className="text-slate-500 text-sm font-medium mb-1">{c.title}</div>
                            <div className="text-2xl font-bold text-slate-800">{c.count}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="hms-card p-6 text-center text-slate-500 min-h-[300px] flex flex-col items-center justify-center">
                <h3 className="text-lg font-semibold text-slate-700">Detailed Staff Management Coming Soon</h3>
                <p className="text-sm mt-2 max-w-sm">Set up roles (Doctor, Nurse, Desk), manage their permissions, and track daily biometric attendance in the upcoming Phase 2 release.</p>
            </div>
        </div>
    );
}
