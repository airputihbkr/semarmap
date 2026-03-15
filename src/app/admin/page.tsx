"use client";

import Link from 'next/link';
import { ArrowLeft, Users, ShieldCheck, Map, Download, Fingerprint } from 'lucide-react';
import { getAllBusinesses, updateBusinessStatus } from '@/lib/supabaseClient';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const DynamicMap = dynamic(() => import('@/components/Map'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-900 animate-pulse rounded-xl flex items-center justify-center text-slate-400 font-medium">Loading Map...</div>
});

export default function AdminPanel() {
    const [data, setData] = useState<any[]>([]);
    const [refresh, setRefresh] = useState(0);

    useEffect(() => {
        getAllBusinesses().then(d => setData(d));
    }, [refresh]);

    const handleUpdate = async (id: string, status: string) => {
        await updateBusinessStatus(id, status);
        setRefresh(r => r + 1);
    };

    const pendingData = data.filter(d => d.status === 'pending');
    const approvedData = data.filter(d => d.status === 'approved');

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shadow-md z-10 sticky top-0 w-full text-white">
                <div className="flex items-center gap-4 max-w-7xl mx-auto w-full">
                    <Link href="/" className="p-2 hover:bg-slate-800 rounded-full transition"><ArrowLeft className="w-5 h-5" /></Link>
                    <h1 className="text-xl font-bold flex items-center gap-2"><Fingerprint /> Gov/Admin Portal</h1>
                </div>
            </header>

            <main className="flex-1 max-w-7xl mx-auto w-full p-6 lg:p-10">

                <div className="mb-10 flex gap-4">
                    <button className="bg-emerald-600 justify-center text-white px-6 py-3 rounded-lg font-bold shadow-md hover:bg-emerald-500 flex items-center gap-2"><Map className="w-5 h-5" /> Buka Peta Heatmap Ekonomi (Mode Pemkot)</button>
                    <button className="bg-slate-900 border border-slate-700 text-slate-300 justify-center px-6 py-3 rounded-lg font-bold shadow-sm hover:bg-slate-800 flex items-center gap-2"><Download className="w-5 h-5" /> Export Data BPS (.csv)</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
                    <div className="bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-800 flex items-center gap-4">
                        <div className="p-4 bg-blue-500/20 text-blue-400 rounded-xl"><Users className="w-8 h-8" /></div>
                        <div>
                            <p className="text-sm text-slate-400 font-medium tracking-wide">Total Users</p>
                            <h4 className="text-2xl font-black text-white">2,400</h4>
                        </div>
                    </div>
                    <div className="bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-800 flex items-center gap-4">
                        <div className="p-4 bg-emerald-500/20 text-emerald-400 rounded-xl"><ShieldCheck className="w-8 h-8" /></div>
                        <div>
                            <p className="text-sm text-slate-400 font-medium tracking-wide">Approved UMKM</p>
                            <h4 className="text-2xl font-black text-white">{approvedData.length}</h4>
                        </div>
                    </div>
                </div>

                <h2 className="text-xl font-bold mb-4 text-white">Pending Approvals (Submission Baru)</h2>
                <div className="bg-slate-900 shadow-sm border border-slate-800 rounded-2xl overflow-hidden overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-300 min-w-[600px]">
                        <thead className="bg-slate-950 text-slate-200 border-b border-slate-800">
                            <tr>
                                <th className="py-4 px-6 font-semibold">Nama Usaha</th>
                                <th className="py-4 px-6 font-semibold">Kategori</th>
                                <th className="py-4 px-6 font-semibold">Alamat</th>
                                <th className="py-4 px-6 font-semibold">Koordinat</th>
                                <th className="py-4 px-6 font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800">
                            {pendingData.length === 0 ? (
                                <tr>
                                    <td className="py-8 px-6 text-center text-slate-500 italic" colSpan={5}>Tidak ada data pending yang menunggu verifikasi.</td>
                                </tr>
                            ) : pendingData.map((b, i) => (
                                <tr key={b.id || i} className="hover:bg-slate-800/50 transition">
                                    <td className="py-4 px-6 font-bold text-white">{b.name}</td>
                                    <td className="py-4 px-6"><span className="bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded text-xs">{b.category}</span></td>
                                    <td className="py-4 px-6 truncate max-w-[200px]">{b.address}</td>
                                    <td className="py-4 px-6 font-mono text-xs">{b.latitude}, {b.longitude}</td>
                                    <td className="py-4 px-6 flex justify-center gap-2">
                                        <button onClick={() => handleUpdate(b.id, 'approved')} className="bg-emerald-500/10 text-emerald-400 hover:bg-emerald-600 hover:text-white px-3 py-1.5 rounded-md font-semibold transition text-xs">Verify</button>
                                        <button onClick={() => handleUpdate(b.id, 'rejected')} className="bg-red-500/10 text-red-500 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-md font-semibold transition text-xs">Reject</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="mt-10">
                    <h2 className="text-xl font-bold mb-4 text-white">Peta Manajemen Wilayah</h2>
                    <div className="w-full h-[500px] bg-slate-900 shadow-sm border border-slate-800 rounded-2xl overflow-hidden p-2">
                        <DynamicMap businesses={data} showClusters={true} />
                    </div>
                </div>
            </main>
        </div>
    );
}
