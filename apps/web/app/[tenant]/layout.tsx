import type { Metadata } from 'next';
import { Sidebar } from '../../components/layout/Sidebar';
import { Header } from '../../components/layout/Header';

export const metadata: Metadata = {
    title: 'Hospital Dashboard | Nexora HMS',
};

interface HospitalLayoutProps {
    children: React.ReactNode;
    params: Promise<{ tenant: string }>;
}

export default async function HospitalLayout({ children, params }: HospitalLayoutProps) {
    const { tenant } = await params;

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">
            <Sidebar tenant={tenant} />
            <div className="flex-1 ml-[260px] flex flex-col min-h-screen">
                <Header tenant={tenant} />
                <main className="flex-1 p-6 md:p-8">
                    {children}
                </main>
                <footer className="px-8 py-4 border-t border-slate-200 text-xs text-slate-400 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <img src="/logo.png" alt="Nexora Logo" className="h-5 opacity-75 grayscale hover:grayscale-0 transition-all object-contain" />
                        <span>© 2026 Nexora HMS. All rights reserved.</span>
                    </div>
                    <span>Version 1.0.0 | <a href="https://globalwebify.com/support" className="text-blue-600 hover:underline">Support</a></span>
                </footer>
            </div>
        </div>
    );
}
