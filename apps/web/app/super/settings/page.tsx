import type { Metadata } from 'next';
import { Settings, Save } from 'lucide-react';

export const metadata: Metadata = { title: 'Global Settings | Nexora HMS' };

export default function SuperSettingsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Settings className="text-slate-600" size={24} />
                Global Platform Settings
            </h1>

            <div className="hms-card max-w-2xl p-6 space-y-4">
                <h3 className="font-bold border-b pb-2 mb-4">White-Label Configurations</h3>
                <div>
                    <label className="block text-sm font-semibold mb-1">Platform Name</label>
                    <input className="w-full border rounded-lg p-2 text-sm max-w-md" defaultValue="Global Webify Cloud HMS" />
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-1">Support Email</label>
                    <input className="w-full border rounded-lg p-2 text-sm max-w-md" defaultValue="support@globalwebify.com" />
                </div>
                <div>
                    <label className="block text-sm font-semibold mb-1">Base Tenant Domain</label>
                    <input className="w-full border rounded-lg p-2 text-sm max-w-md font-mono" defaultValue=".globalwebify.com" />
                </div>
                <div className="pt-4 border-t mt-6 flex">
                    <button className="btn bg-blue-600 hover:bg-blue-700 text-white font-medium flex items-center gap-2 shadow-md">
                        <Save size={16} /> Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
