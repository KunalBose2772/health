import type { Metadata } from 'next';
import { Settings, Shield, UserCog, Mail } from 'lucide-react';

export const metadata: Metadata = { title: 'Settings | Nexora HMS' };

export default function SettingsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Settings className="text-slate-600" size={24} />
                Hospital Configuration
            </h1>
            <div className="bg-white rounded-xl shadow-sm border border-slate-200">
                <div className="border-b border-slate-100 flex p-4 pb-0 text-sm font-medium text-slate-500">
                    <button className="px-4 py-2 border-b-2 border-blue-600 text-blue-600">General</button>
                    <button className="px-4 py-2 hover:text-slate-800">Security</button>
                    <button className="px-4 py-2 hover:text-slate-800">Integrations</button>
                </div>
                <div className="p-6 max-w-xl space-y-4">
                    <div>
                        <label className="block text-sm font-semibold mb-1">Hospital Name</label>
                        <input className="w-full border rounded-lg p-2 text-sm" defaultValue="Demo Hospital" />
                    </div>
                    <div>
                        <label className="block text-sm font-semibold mb-1">Contact Email</label>
                        <input className="w-full border rounded-lg p-2 text-sm" defaultValue="admin@demohospital.com" />
                    </div>
                    <button className="btn btn-primary text-sm font-medium mt-4">Save Configuration</button>
                </div>
            </div>
        </div>
    );
}
