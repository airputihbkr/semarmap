"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send } from 'lucide-react';
import { addBusiness } from '@/lib/supabaseClient';

export default function AddBusiness() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            name: formData.get('name'),
            category: formData.get('category'),
            description: formData.get('description'),
            latitude: parseFloat(formData.get('latitude') as string),
            longitude: parseFloat(formData.get('longitude') as string),
            address: formData.get('address'),
            status: 'pending' // need admin approval
        };

        const { error } = await addBusiness(data);
        setLoading(false);

        if (error) alert('Error submitting business');
        else setSuccess(true);
    };

    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 shadow-sm z-10 sticky top-0">
                <div className="flex items-center gap-4 max-w-3xl mx-auto w-full">
                    <Link href="/" className="p-2 hover:bg-slate-800 rounded-full transition"><ArrowLeft className="w-5 h-5 text-slate-300" /></Link>
                    <h1 className="text-xl font-bold text-white">Register Business</h1>
                </div>
            </header>

            <main className="flex-1 max-w-3xl mx-auto w-full p-6">
                {success ? (
                    <div className="bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 p-6 rounded-xl text-center shadow-sm">
                        <h2 className="text-2xl font-bold mb-2">Registration Successful! 🎉</h2>
                        <p className="mb-6">Data UMKM Anda telah masuk ke dalam sistem dan menunggu verifikasi Admin. (Biaya: 10 Tokens)</p>
                        <Link href="/map" className="inline-block bg-emerald-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-emerald-500 transition">
                            Kembali ke Peta
                        </Link>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-800 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-semibold text-slate-300">Nama Usaha</label>
                                <input required name="name" type="text" className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:ring-emerald-500 focus:border-emerald-500" placeholder="Contoh: Toko Kopi Semar" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-300">Kategori</label>
                                <select required name="category" className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:ring-emerald-500 focus:border-emerald-500">
                                    <option value="">Pilih Kategori...</option>
                                    <option value="UMKM">UMKM Umum</option>
                                    <option value="Culinary">Kuliner</option>
                                    <option value="Services">Jasa Lokal</option>
                                    <option value="Crafts">Kerajinan Kreatif</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-300">Alamat Lengkap</label>
                                <input required name="address" type="text" className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:ring-emerald-500 focus:border-emerald-500" placeholder="Jl. Pahlawan No. 1" />
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-semibold text-slate-300">Deskripsi Singkat</label>
                                <textarea required name="description" rows={3} className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:ring-emerald-500 focus:border-emerald-500" placeholder="Jelaskan mengenai produk atau jasa anda..."></textarea>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-300">Latitude (Garis Lintang)</label>
                                <input required name="latitude" type="number" step="any" className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:ring-emerald-500 focus:border-emerald-500" placeholder="-6.9932" />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-300">Longitude (Garis Bujur)</label>
                                <input required name="longitude" type="number" step="any" className="w-full bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-3 focus:ring-emerald-500 focus:border-emerald-500" placeholder="110.4203" />
                            </div>
                        </div>

                        <button disabled={loading} type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-lg py-4 rounded-xl shadow-lg transition flex justify-center items-center gap-2">
                            {loading ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div> : <><Send /> Submit (10 Tokens)</>}
                        </button>
                    </form>
                )}
            </main>
        </div>
    );
}
