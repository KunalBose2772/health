import { SuperSidebar } from '../../components/layout/SuperSidebar';
import { SuperHeader } from '../../components/layout/SuperHeader';

export default function SuperAdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-slate-50 font-sans antialiased text-slate-900">
            <SuperSidebar />
            <div className="flex-1 ml-[260px] flex flex-col">
                <SuperHeader />
                <main className="p-8 pb-24 flex-1 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}
