import type { Metadata } from 'next';
import {
    IndianRupee, CalendarDays, BedDouble, FlaskConical,
    TrendingUp, TrendingDown, BarChart2, UserPlus,
    FileText, Pill, TestTube, BedSingle, AlertTriangle, AlertCircle
} from 'lucide-react';

export const metadata: Metadata = { title: 'Dashboard' };

interface DashboardPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function DashboardPage({ params }: DashboardPageProps) {
    const { tenant } = await params;
    const today = new Date().toLocaleDateString('en-IN', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    });

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Good Morning, Dr. Admin</h1>
                    <p className="text-slate-500 text-sm mt-1">{today}</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="btn btn-secondary text-sm flex items-center gap-2">
                        <BarChart2 size={15} /> Daily Report
                    </button>
                    <button className="btn btn-primary text-sm flex items-center gap-2">
                        <UserPlus size={15} /> New Patient
                    </button>
                </div>
            </div>

            {/* ── KPI Stat Cards ───────────────────────────────── */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    {
                        label: "Today's Revenue",
                        value: '₹1,24,500',
                        change: '+12.5%',
                        trend: 'up',
                        Icon: IndianRupee,
                        color: 'from-blue-500 to-blue-600',
                        bgLight: 'bg-blue-50',
                        iconColor: 'text-blue-600',
                    },
                    {
                        label: 'Appointments Today',
                        value: '68',
                        change: '+8.2%',
                        trend: 'up',
                        Icon: CalendarDays,
                        color: 'from-emerald-500 to-emerald-600',
                        bgLight: 'bg-emerald-50',
                        iconColor: 'text-emerald-600',
                    },
                    {
                        label: 'Bed Occupancy',
                        value: '74%',
                        change: '37/50 beds',
                        trend: 'neutral',
                        Icon: BedDouble,
                        color: 'from-amber-500 to-amber-600',
                        bgLight: 'bg-amber-50',
                        iconColor: 'text-amber-600',
                    },
                    {
                        label: 'Lab Pending',
                        value: '12',
                        change: 'Reports due',
                        trend: 'warn',
                        Icon: FlaskConical,
                        color: 'from-red-500 to-red-600',
                        bgLight: 'bg-red-50',
                        iconColor: 'text-red-600',
                    },
                ].map((stat) => (
                    <div key={stat.label} className="stat-card group cursor-pointer">
                        <div className="flex items-start justify-between mb-4">
                            <div className={`w-10 h-10 ${stat.bgLight} rounded-xl flex items-center justify-center`}>
                                <stat.Icon size={20} className={stat.iconColor} />
                            </div>
                            <span className={`text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1 ${stat.trend === 'up'
                                ? 'text-emerald-700 bg-emerald-100'
                                : stat.trend === 'warn'
                                    ? 'text-red-700 bg-red-100'
                                    : 'text-slate-600 bg-slate-100'
                                }`}>
                                {stat.trend === 'up' && <TrendingUp size={11} />}
                                {stat.trend === 'down' && <TrendingDown size={11} />}
                                {stat.change}
                            </span>
                        </div>
                        <div className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</div>
                        <div className="text-slate-500 text-xs">{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* ── Charts Row ───────────────────────────────────── */}
            <div className="grid lg:grid-cols-3 gap-6">
                {/* Revenue Chart Placeholder */}
                <div className="lg:col-span-2 hms-card p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="font-semibold text-slate-800">Revenue Trend</h2>
                            <p className="text-xs text-slate-500">Last 30 days</p>
                        </div>
                        <select className="text-xs border border-slate-200 rounded-lg px-3 py-1.5 text-slate-600 outline-none">
                            <option>Last 30 Days</option>
                            <option>Last 3 Months</option>
                            <option>This Year</option>
                        </select>
                    </div>
                    <div className="h-52 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl flex items-center justify-center border border-dashed border-blue-200">
                        <div className="text-center">
                            <BarChart2 size={40} className="text-blue-300 mx-auto mb-2" />
                            <p className="text-slate-400 text-sm">Revenue chart (ApexCharts)</p>
                            <p className="text-slate-300 text-xs">Rendered client-side</p>
                        </div>
                    </div>
                </div>

                {/* Bed Occupancy */}
                <div className="hms-card p-6">
                    <h2 className="font-semibold text-slate-800 mb-1">Bed Occupancy</h2>
                    <p className="text-xs text-slate-500 mb-6">By ward today</p>
                    <div className="space-y-3">
                        {[
                            { ward: 'General Ward', occupied: 18, total: 20, color: 'bg-blue-500' },
                            { ward: 'ICU', occupied: 8, total: 10, color: 'bg-red-500' },
                            { ward: 'Private', occupied: 6, total: 12, color: 'bg-emerald-500' },
                            { ward: 'Paediatric', occupied: 5, total: 8, color: 'bg-amber-500' },
                        ].map((w) => (
                            <div key={w.ward}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-xs font-medium text-slate-700">{w.ward}</span>
                                    <span className="text-xs text-slate-500">{w.occupied}/{w.total}</span>
                                </div>
                                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full ${w.color} rounded-full transition-all duration-500`}
                                        style={{ width: `${(w.occupied / w.total) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Activity Row ─────────────────────────────────── */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Today's Appointments */}
                <div className="hms-card">
                    <div className="p-6 pb-0 flex items-center justify-between">
                        <h2 className="font-semibold text-slate-800">Today&apos;s Appointments</h2>
                        <a href={`/${tenant}/appointments`} className="text-xs text-blue-600 hover:text-blue-800 font-medium">View All →</a>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="hms-table mt-4">
                            <thead>
                                <tr>
                                    <th>Token</th>
                                    <th>Patient</th>
                                    <th>Doctor</th>
                                    <th>Time</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    { token: '#001', patient: 'Rajesh Kumar', doctor: 'Dr. Sharma', time: '09:15', status: 'Completed', statusClass: 'badge-success' },
                                    { token: '#002', patient: 'Priya Patel', doctor: 'Dr. Verma', time: '09:30', status: 'In Consult', statusClass: 'badge-info' },
                                    { token: '#003', patient: 'Arjun Singh', doctor: 'Dr. Sharma', time: '09:45', status: 'Arrived', statusClass: 'badge-warning' },
                                    { token: '#004', patient: 'Meena Devi', doctor: 'Dr. Iyer', time: '10:00', status: 'Scheduled', statusClass: 'badge-neutral' },
                                ].map((row) => (
                                    <tr key={row.token} className="cursor-pointer">
                                        <td className="font-medium text-blue-600">{row.token}</td>
                                        <td>{row.patient}</td>
                                        <td className="text-slate-500">{row.doctor}</td>
                                        <td>{row.time}</td>
                                        <td><span className={`badge ${row.statusClass}`}>{row.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="hms-card p-6">
                    <h2 className="font-semibold text-slate-800 mb-4">Quick Actions</h2>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: 'Register Patient', Icon: UserPlus, href: `/${tenant}/patients/new`, color: 'bg-blue-50 hover:bg-blue-100 text-blue-700' },
                            { label: 'New Appointment', Icon: CalendarDays, href: `/${tenant}/appointments`, color: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700' },
                            { label: 'Create Invoice', Icon: FileText, href: `/${tenant}/billing`, color: 'bg-amber-50 hover:bg-amber-100 text-amber-700' },
                            { label: 'Issue Medicine', Icon: Pill, href: `/${tenant}/pharmacy`, color: 'bg-purple-50 hover:bg-purple-100 text-purple-700' },
                            { label: 'Lab Order', Icon: TestTube, href: `/${tenant}/laboratory`, color: 'bg-cyan-50 hover:bg-cyan-100 text-cyan-700' },
                            { label: 'Admit Patient', Icon: BedSingle, href: `/${tenant}/ipd`, color: 'bg-red-50 hover:bg-red-100 text-red-700' },
                        ].map((qa) => (
                            <a
                                key={qa.label}
                                href={qa.href}
                                className={`${qa.color} rounded-xl p-4 flex items-center gap-3 transition-colors font-medium text-sm`}
                            >
                                <qa.Icon size={18} className="shrink-0" />
                                {qa.label}
                            </a>
                        ))}
                    </div>

                    {/* Alerts */}
                    <div className="mt-4 space-y-2">
                        <div className="flex items-start gap-3 bg-amber-50 border border-amber-200 rounded-lg p-3">
                            <AlertTriangle size={15} className="text-amber-500 mt-0.5 shrink-0" />
                            <div>
                                <p className="text-xs font-semibold text-amber-800">Low Stock Alert</p>
                                <p className="text-xs text-amber-600">Paracetamol 500mg — only 20 tablets remaining</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-lg p-3">
                            <AlertCircle size={15} className="text-red-500 mt-0.5 shrink-0" />
                            <div>
                                <p className="text-xs font-semibold text-red-800">Expiry Warning</p>
                                <p className="text-xs text-red-600">3 medicine batches expire within 30 days</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Doctor Availability ──────────────────────────── */}
            <div className="hms-card p-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="font-semibold text-slate-800">Doctor Availability — Today</h2>
                    <a href={`/${tenant}/hr/staff`} className="text-xs text-blue-600 hover:text-blue-800 font-medium">Manage Staff →</a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                    {[
                        { name: 'Dr. R. Sharma', dept: 'Cardiology', patients: 12, status: 'active' },
                        { name: 'Dr. S. Verma', dept: 'Orthopaedics', patients: 8, status: 'active' },
                        { name: 'Dr. P. Iyer', dept: 'Paediatrics', patients: 10, status: 'active' },
                        { name: 'Dr. A. Khan', dept: 'Neurology', patients: 0, status: 'break' },
                        { name: 'Dr. M. Nair', dept: 'Gynaecology', patients: 7, status: 'active' },
                    ].map((doc) => (
                        <div key={doc.name} className="border border-slate-200 rounded-xl p-3 text-center hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer">
                            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-sm">
                                {doc.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                            </div>
                            <div className="text-xs font-medium text-slate-800 truncate">{doc.name}</div>
                            <div className="text-xs text-slate-500">{doc.dept}</div>
                            <div className="mt-2 flex items-center justify-center gap-1">
                                <span className={`w-1.5 h-1.5 rounded-full ${doc.status === 'active' ? 'bg-emerald-500' : 'bg-amber-400'}`}></span>
                                <span className="text-xs text-slate-500">{doc.patients} patients</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
