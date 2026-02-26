import type { Metadata } from 'next';
import { Globe, Palette, Settings } from 'lucide-react';

export const metadata: Metadata = { title: 'CMS | Nexora HMS' };

export default function CMSPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Globe className="text-purple-600" size={24} />
                    CMS & Landing Page
                </h1>
                <p className="text-slate-500 text-sm">Design your hospital's public-facing website</p>
            </div>
            <div className="hms-card p-12 text-center text-slate-500 border-dashed border-2">
                <Palette size={48} className="mx-auto mb-4 text-slate-300" />
                <h2 className="text-lg font-bold text-slate-700">Dynamic Website Builder</h2>
                <p className="max-w-md mx-auto mt-2 text-sm">Pick themes, set SEO tags, and publish doctors directly to your custom subdomain or domain.</p>
                <button className="btn mt-6 border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 px-6 py-2 rounded-lg font-medium shadow-sm"><Settings size={14} className="inline mr-2" /> Configure Theme</button>
            </div>
        </div>
    );
}
