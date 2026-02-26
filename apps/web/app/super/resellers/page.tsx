import type { Metadata } from 'next';
import { Users, UserPlus } from 'lucide-react';

export const metadata: Metadata = { title: 'Resellers | Nexora HMS' };

export default function SuperResellersPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Users className="text-amber-600" size={24} />
                    Reseller/Partner Network
                </h1>
                <button className="btn bg-amber-600 hover:bg-amber-700 text-white font-medium flex gap-2">
                    <UserPlus size={16} /> Onboard Partner
                </button>
            </div>

            <div className="hms-card">
                <table className="hms-table w-full">
                    <thead>
                        <tr>
                            <th>Partner ID</th>
                            <th>Agency Name</th>
                            <th>Tenants Onboarded</th>
                            <th>Revenue Share</th>
                            <th className="text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="hover:bg-slate-50">
                            <td className="font-mono text-sm font-bold">PT-A101</td>
                            <td className="font-semibold">Delhi Tech Solutions</td>
                            <td className="text-blue-600 font-bold">14 Hospitals</td>
                            <td className="font-semibold text-emerald-600">₹1.4M (10%)</td>
                            <td className="text-right"><button className="text-blue-600 text-sm font-medium">View Ledger</button></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}
