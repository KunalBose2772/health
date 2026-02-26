import type { Metadata } from 'next';
import { CalendarDays, Search, Plus, Filter, UserRound, Clock, MapPin, CheckCircle, XCircle } from 'lucide-react';

export const metadata: Metadata = { title: 'Appointments | Nexora HMS' };

interface AppointmentsPageProps {
    params: Promise<{ tenant: string }>;
}

export default async function AppointmentsPage({ params }: AppointmentsPageProps) {
    const { tenant } = await params;

    const appointments = [
        { id: '#APT-4921', patient: 'Rajesh Kumar', doctor: 'Dr. Sharma', dept: 'Cardiology', time: '09:15 AM', status: 'Completed', type: 'Follow-up' },
        { id: '#APT-4922', patient: 'Priya Patel', doctor: 'Dr. Verma', dept: 'Orthopaedics', time: '09:30 AM', status: 'In Consult', type: 'New Patient' },
        { id: '#APT-4923', patient: 'Arjun Singh', doctor: 'Dr. Sharma', dept: 'Cardiology', time: '09:45 AM', status: 'Arrived', type: 'Routine' },
        { id: '#APT-4924', patient: 'Meena Devi', doctor: 'Dr. Iyer', dept: 'Paediatrics', time: '10:00 AM', status: 'Scheduled', type: 'Vaccination' },
        { id: '#APT-4925', patient: 'Sanjay Verma', doctor: 'Dr. Nair', dept: 'General', time: '10:30 AM', status: 'Cancelled', type: 'Consultation' },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header section */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                        <CalendarDays className="text-emerald-600" size={24} />
                        Appointments
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">Manage today&apos;s schedule and upcoming visits</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button className="btn btn-secondary text-sm flex-1 sm:flex-none justify-center">
                        <Filter size={16} /> Filter by Doctor
                    </button>
                    <a href={`/${tenant}/appointments/new`} className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-sm flex flex-1 sm:flex-none justify-center items-center gap-2 rounded-xl transition-all shadow-md shadow-emerald-500/20 font-medium px-4 py-2">
                        <Plus size={16} /> Book Appointment
                    </a>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Scheduled Today', value: '68', color: 'bg-emerald-50 text-emerald-700 border border-emerald-100' },
                    { label: 'Completed', value: '24', color: 'bg-blue-50 text-blue-700 border border-blue-100' },
                    { label: 'Waiting/Arrived', value: '12', color: 'bg-amber-50 text-amber-700 border border-amber-100' },
                    { label: 'Cancelled', value: '3', color: 'bg-red-50 text-red-700 border border-red-100' },
                ].map((stat, i) => (
                    <div key={i} className={`rounded-xl p-4 ${stat.color}`}>
                        <div className="text-xs font-semibold uppercase tracking-wider opacity-70 mb-1">{stat.label}</div>
                        <div className="text-3xl font-bold tracking-tight">{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Main Interface Layout - 2 Columns */}
            <div className="grid lg:grid-cols-4 gap-6">

                {/* Left Col: Calendar & Filters */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="hms-card p-4">
                        <h3 className="font-semibold text-slate-800 mb-3 text-sm">Select Date</h3>
                        {/* Placeholder for react-day-picker calendar */}
                        <div className="bg-slate-50 border border-slate-100 rounded-lg h-64 flex items-center justify-center flex-col text-slate-400">
                            <CalendarDays size={32} className="mb-2 opacity-50" />
                            <span className="text-sm">Interactive Calendar Module</span>
                        </div>
                    </div>

                    <div className="hms-card p-4">
                        <h3 className="font-semibold text-slate-800 mb-3 text-sm">Departments</h3>
                        <div className="space-y-2">
                            {['All Departments', 'Cardiology', 'Orthopaedics', 'Paediatrics', 'General Medicine', 'Neurology'].map((d, i) => (
                                <label key={i} className="flex items-center gap-2 cursor-pointer group">
                                    <input type="checkbox" className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" defaultChecked={i === 0} />
                                    <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">{d}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Col: Timeline/List view */}
                <div className="lg:col-span-3 space-y-4">
                    <div className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-200 shadow-sm">
                        <div className="relative w-full md:w-64">
                            <input
                                type="text"
                                placeholder="Search patient name, token..."
                                className="w-full pl-9 pr-4 py-1.5 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:ring-2 focus:ring-emerald-500/30 outline-none transition-all"
                            />
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                        </div>
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                            <button className="px-3 py-1 text-xs font-medium bg-white shadow-sm text-slate-800 rounded-md">List View</button>
                            <button className="px-3 py-1 text-xs font-medium text-slate-500 hover:text-slate-800 rounded-md">Timeline</button>
                        </div>
                    </div>

                    {/* Appointment Cards */}
                    <div className="space-y-3">
                        {appointments.map((apt) => (
                            <div key={apt.id} className="bg-white border text-left border-slate-200 rounded-xl p-4 hover:shadow-md hover:border-emerald-200 transition-all group flex flex-col md:flex-row md:items-center justify-between gap-4">

                                <div className="flex items-start gap-4">
                                    <div className="flex flex-col items-center justify-center bg-slate-50 border border-slate-100 rounded-lg p-2 min-w-[80px]">
                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Time</div>
                                        <div className="font-semibold text-slate-800 text-sm whitespace-nowrap">{apt.time}</div>
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[10px] font-mono text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">{apt.id}</span>
                                            <span className={`badge ${apt.status === 'Completed' ? 'badge-success' :
                                                    apt.status === 'In Consult' ? 'badge-info' :
                                                        apt.status === 'Arrived' ? 'badge-warning' :
                                                            apt.status === 'Cancelled' ? 'badge-error' : 'badge-neutral'
                                                }`}>{apt.status}</span>
                                            <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{apt.type}</span>
                                        </div>
                                        <div className="font-bold text-slate-900 text-lg group-hover:text-emerald-700 transition-colors">
                                            {apt.patient}
                                        </div>
                                        <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                                            <span className="flex items-center gap-1.5"><UserRound size={13} className="text-slate-400" /> {apt.doctor}</span>
                                            <span className="flex items-center gap-1.5"><MapPin size={13} className="text-slate-400" /> Room 302, {apt.dept}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-2 border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-4">
                                    {apt.status === 'Scheduled' && (
                                        <button className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-50 hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 transition-colors border border-slate-100" title="Mark Arrived">
                                            <CheckCircle size={15} />
                                        </button>
                                    )}
                                    <button className="px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors border border-emerald-100">
                                        Open Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center mt-6">
                        <button className="text-sm font-medium text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 transition-colors">
                            Load More Appointments
                        </button>
                    </div>

                </div>
            </div>
        </div>
    );
}
