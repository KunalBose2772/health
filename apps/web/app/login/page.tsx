'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { authApi } from '../../lib/api';
import { DatabaseZap, ShieldCheck, FileText, BrainCircuit, Hospital, ShieldAlert } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [form, setForm] = useState({ email: '', password: '', tenantSlug: '' });
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState<'hospital' | 'superadmin'>('hospital');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            let response;

            if (mode === 'superadmin') {
                response = await authApi.superLogin({ email: form.email, password: form.password });
                const { accessToken, refreshToken } = response.data;
                localStorage.setItem('hms_access_token', accessToken);
                localStorage.setItem('hms_refresh_token', refreshToken);
                toast.success('Welcome back, Super Admin!');
                router.push('/super/dashboard');
            } else {
                if (!form.tenantSlug) {
                    toast.error('Please enter your hospital code');
                    setLoading(false);
                    return;
                }
                localStorage.setItem('hms_tenant_slug', form.tenantSlug);
                response = await authApi.login({ email: form.email, password: form.password });
                const { accessToken, refreshToken, user } = response.data;
                localStorage.setItem('hms_access_token', accessToken);
                localStorage.setItem('hms_refresh_token', refreshToken);
                toast.success(`Welcome back, ${user.name}!`);
                router.push(`/${form.tenantSlug}/dashboard`);
            }
        } catch (error: any) {
            const msg = error?.response?.data?.message || 'Login failed. Please check your credentials.';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-slate-50">
            {/* Left Panel - Branding */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E40AF 50%, #0F172A 100%)' }}>
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                        backgroundSize: '40px 40px',
                    }}
                />

                <div className="relative z-10 text-center px-12">
                    <img src="/logo.png" alt="Nexora Logo" className="h-[250px] w-auto object-contain mx-auto mb-8 drop-shadow-xl" />

                    {/* Features highlight */}
                    <div className="space-y-3 text-left">
                        {([
                            { Icon: DatabaseZap, text: 'Multi-tenant, database-isolated' },
                            { Icon: ShieldCheck, text: 'Enterprise-grade security' },
                            { Icon: FileText, text: 'EMR & Billing compliant' },
                            { Icon: BrainCircuit, text: 'AI-ready architecture' },
                        ] as const).map(({ Icon, text }) => (
                            <div key={text} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-2.5 text-slate-300 text-sm">
                                <Icon size={16} className="text-blue-300 shrink-0" />
                                <span>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel - Form */}
            <div className="flex-1 flex items-center justify-center p-8">
                <div className="w-full max-w-md">
                    {/* Mobile logo */}
                    <div className="lg:hidden text-center mb-8">
                        <img src="/logo.png" alt="Nexora Logo" className="h-24 w-auto object-contain mx-auto mb-3" />
                    </div>

                    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
                        <h2 className="text-2xl font-bold text-slate-900 mb-1">Welcome Back</h2>
                        <p className="text-slate-500 text-sm mb-6">Sign in to your hospital account</p>

                        {/* Mode Toggle */}
                        <div className="flex rounded-xl bg-slate-100 p-1 mb-6">
                            <button
                                onClick={() => setMode('hospital')}
                                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${mode === 'hospital'
                                    ? 'bg-white shadow text-blue-700'
                                    : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                <Hospital size={14} /> Hospital Login
                            </button>
                            <button
                                onClick={() => setMode('superadmin')}
                                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${mode === 'superadmin'
                                    ? 'bg-white shadow text-blue-700'
                                    : 'text-slate-500 hover:text-slate-700'
                                    }`}
                            >
                                <ShieldAlert size={14} /> Super Admin
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Hospital Slug */}
                            {mode === 'hospital' && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                        Hospital Code
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={form.tenantSlug}
                                            onChange={(e) => setForm({ ...form, tenantSlug: e.target.value.toLowerCase().replace(/\s/g, '-') })}
                                            placeholder="e.g. apollo-hospitals"
                                            className="hms-input pl-4 pr-4 py-3"
                                            required
                                        />
                                        <span className="absolute right-3 top-3 text-xs text-slate-400">.globalwebify.com</span>
                                    </div>
                                </div>
                            )}

                            {/* Email */}
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1.5">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    placeholder="you@hospital.com"
                                    className="hms-input py-3"
                                    required
                                    autoComplete="email"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <div className="flex items-center justify-between mb-1.5">
                                    <label className="block text-sm font-medium text-slate-700">Password</label>
                                    <a href="#" className="text-xs text-blue-600 hover:text-blue-800">Forgot password?</a>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        value={form.password}
                                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                                        placeholder="••••••••"
                                        className="hms-input py-3 pr-10"
                                        required
                                        autoComplete="current-password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 text-sm"
                                    >
                                        {showPassword ? '🙈' : '👁️'}
                                    </button>
                                </div>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full btn btn-primary py-3 text-base justify-center mt-2"
                            >
                                {loading ? (
                                    <span className="flex items-center gap-2">
                                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                        </svg>
                                        Signing In...
                                    </span>
                                ) : (
                                    'Sign In →'
                                )}
                            </button>
                        </form>

                        <p className="text-center text-xs text-slate-400 mt-6">
                            Need a demo?{' '}
                            <a href="mailto:sales@globalwebify.com" className="text-blue-600 hover:underline">
                                Contact sales
                            </a>
                        </p>
                    </div>

                    <p className="text-center text-xs text-slate-400 mt-6">
                        Protected by Argon2id encryption · 2FA available ·{' '}
                        <a href="#" className="hover:underline">Privacy Policy</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
