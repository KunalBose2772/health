import Link from 'next/link';
import type { Metadata } from 'next';
import {
    Users, CalendarDays, Stethoscope, BedDouble, FlaskConical, Pill,
    CreditCard, UserCog, BarChart3, Globe, ShieldCheck, BrainCircuit,
    CheckCircle2, ClipboardList, Activity
} from 'lucide-react';

export const metadata: Metadata = {
    title: 'Nexora HMS – Scalable Hospital Management System',
    description:
        "Nexora HMS — scalable, secure, and modular Hospital ERP platform. Multi-tenant, AI-ready, and EMR-compliant.",
};

const modules = [
    { Icon: Users, title: 'Patient Management (EMR)', desc: 'Unique IDs, SOAP notes, ICD-10, allergies, digital signatures, file uploads' },
    { Icon: CalendarDays, title: 'Appointment & Queue', desc: 'Doctor calendar, token system, online booking, SMS/WhatsApp reminders' },
    { Icon: Stethoscope, title: 'OPD Management', desc: 'Consultation workflow, prescriptions, lab requests, follow-up scheduling' },
    { Icon: BedDouble, title: 'IPD Management', desc: 'Bed allocation, ward management, nursing notes, discharge summaries' },
    { Icon: FlaskConical, title: 'Laboratory', desc: 'Sample tracking, barcode support, PDF reports, auto reference range detection' },
    { Icon: Pill, title: 'Pharmacy', desc: 'Inventory, batch management, expiry alerts, billing' },
    { Icon: CreditCard, title: 'Billing & Finance', desc: 'OPD/IPD billing, insurance, payment gateway, GST invoices, financial reports' },
    { Icon: UserCog, title: 'HR & Staff', desc: 'RBAC, attendance, shift scheduling, payroll, performance tracking' },
    { Icon: BarChart3, title: 'Reports & Analytics', desc: 'Revenue trends, bed occupancy, doctor performance, department analytics' },
    { Icon: Globe, title: 'CMS Landing Builder', desc: 'Per-hospital website: custom colors, logo, SEO, appointment form, gallery' },
    { Icon: ShieldCheck, title: 'Super Admin Panel', desc: 'Tenant wizard, subscription management, feature flags, usage monitoring' },
    { Icon: BrainCircuit, title: 'AI Ready', desc: 'Architecture prepared for diagnosis assist, report summarization (Phase 3)' },
];

const trustSignals = [
    '99.9% Uptime SLA',
    'GST Invoice Generation',
    'ICD-10 Coding',
    'DPDP Compliant',
    'Payment Gateway Integrated',
];

export default function HomePage() {
    return (
        <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white">
            {/* ── Navigation ─────────────────────────────────────────── */}
            <nav className="border-b border-white/10 backdrop-blur-sm fixed w-full z-50 bg-slate-900/80">
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <img src="/logo.png" alt="Nexora Logo" className="h-[40px] w-auto object-contain drop-shadow-md" />
                    </div>
                    <div className="hidden md:flex items-center gap-8 text-sm text-slate-300">
                        <a href="#features" className="hover:text-white transition-colors">Features</a>
                        <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
                        <a href="#modules" className="hover:text-white transition-colors">Modules</a>
                        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link href="/login" className="text-sm text-slate-300 hover:text-white transition-colors px-4 py-2">
                            Sign In
                        </Link>
                        <Link href="/login" className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium px-5 py-2 rounded-lg transition-all hover:shadow-lg hover:shadow-blue-500/30">
                            Get Started Free
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ── Hero ───────────────────────────────────────────────── */}
            <section className="pt-40 pb-24 px-6 text-center">
                <div className="max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1.5 text-sm text-blue-300 mb-8">
                        <Activity size={14} />
                        Now serving 500+ hospitals
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
                        The <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Future</span> of
                        <br />Hospital Management
                    </h1>

                    <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl mx-auto">
                        SaaS HMS built for multi-speciality hospitals. AI-ready, compliant,
                        true database isolation, and a beautiful per-hospital landing page — included.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link href="/login" className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all hover:shadow-2xl hover:shadow-blue-500/40 hover:-translate-y-0.5">
                            Start Free Trial →
                        </Link>
                        <Link href="https://demo.globalwebify.com" className="border border-white/20 hover:border-white/40 text-white font-medium px-8 py-4 rounded-xl text-lg transition-all hover:bg-white/5">
                            View Live Demo
                        </Link>
                    </div>

                    {/* Trust signals */}
                    <div className="flex flex-wrap justify-center gap-6 mt-16 text-sm text-slate-400">
                        {trustSignals.map((t) => (
                            <span key={t} className="flex items-center gap-1.5">
                                <CheckCircle2 size={14} className="text-blue-400" />
                                {t}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Stats ──────────────────────────────────────────────── */}
            <section className="py-16 border-y border-white/10 bg-white/5">
                <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {[
                        { value: '500+', label: 'Hospitals' },
                        { value: '2M+', label: 'Patients Managed' },
                        { value: '₹500Cr+', label: 'Billing Processed' },
                        { value: '99.9%', label: 'Uptime' },
                    ].map((s) => (
                        <div key={s.label}>
                            <div className="text-4xl font-bold text-blue-400 mb-1">{s.value}</div>
                            <div className="text-slate-400 text-sm">{s.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Modules ────────────────────────────────────────────── */}
            <section id="modules" className="py-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
                        Everything Your Hospital Needs
                    </h2>
                    <p className="text-center text-slate-400 mb-16 max-w-2xl mx-auto">
                        12 integrated modules covering every clinical and administrative workflow
                    </p>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {modules.map((m) => (
                            <div key={m.title} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-blue-400/40 transition-all group">
                                <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center mb-4">
                                    <m.Icon size={20} className="text-blue-400 group-hover:text-blue-300 transition-colors" />
                                </div>
                                <h3 className="font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">{m.title}</h3>
                                <p className="text-slate-400 text-sm leading-relaxed">{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Pricing ────────────────────────────────────────────── */}
            <section id="pricing" className="py-24 px-6 bg-white/5 border-y border-white/10">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Simple, Transparent Pricing</h2>
                    <p className="text-center text-slate-400 mb-16">All plans include per-hospital landing page, free onboarding &lt; 2 days</p>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: 'Starter', price: '₹2,999', period: '/month',
                                color: 'border-slate-600',
                                badge: null,
                                features: ['10 Staff Users', '1,000 Patients/mo', '1 Branch', 'OPD + Pharmacy', 'Billing', 'CMS Landing Page', 'Email Support'],
                            },
                            {
                                name: 'Pro', price: '₹7,999', period: '/month',
                                color: 'border-blue-500',
                                badge: 'Most Popular',
                                features: ['50 Staff Users', '10,000 Patients/mo', '3 Branches', 'Everything in Starter', 'IPD + Lab', 'HR Module', 'Advanced Analytics', 'Custom Domain', '2FA Security', 'Priority Support'],
                            },
                            {
                                name: 'Enterprise', price: '₹19,999', period: '/month',
                                color: 'border-cyan-500',
                                badge: null,
                                features: ['Unlimited Users', 'Unlimited Patients', 'Unlimited Branches', 'Everything in Pro', 'AI Analytics', 'White Label', 'API Access', 'Dedicated Account Manager', 'SLA 99.9%'],
                            },
                        ].map((p) => (
                            <div key={p.name} className={`bg-slate-800/50 border-2 ${p.color} rounded-2xl p-8 relative ${p.badge ? 'scale-105' : ''}`}>
                                {p.badge && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full">
                                        {p.badge}
                                    </div>
                                )}
                                <h3 className="font-bold text-xl mb-1">{p.name}</h3>
                                <div className="text-3xl font-bold text-blue-400 mb-0.5">{p.price}</div>
                                <div className="text-slate-400 text-sm mb-6">{p.period} · billed monthly</div>
                                <ul className="space-y-2.5 mb-8">
                                    {p.features.map((f) => (
                                        <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
                                            <CheckCircle2 size={14} className="text-green-400 shrink-0" /> {f}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/login" className="block text-center bg-blue-600 hover:bg-blue-500 text-white font-medium py-3 rounded-xl transition-colors">
                                    Start Free Trial
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Footer ─────────────────────────────────────────────── */}
            <footer className="py-12 px-6 text-center text-slate-500 text-sm">
                <div className="flex justify-center mb-4">
                    <img src="/logo.png" alt="Nexora" className="h-9 object-contain opacity-60" />
                </div>
                <p className="mb-2">© 2026 Nexora HMS. All rights reserved.</p>
                <p>Powered by Global Webify | <a href="mailto:support@globalwebify.com" className="text-blue-400 hover:text-blue-300">support@globalwebify.com</a></p>
            </footer>
        </main>
    );
}
