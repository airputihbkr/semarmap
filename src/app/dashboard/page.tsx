"use client";

import Link from 'next/link';
import { ArrowLeft, Wallet, PieChart, Activity, Building, TrendingUp, MapPin } from 'lucide-react';

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
            <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shadow-sm z-10 sticky top-0 w-full">
                <div className="flex items-center gap-4 max-w-7xl mx-auto w-full">
                    <Link href="/" className="p-2 hover:bg-slate-800 rounded-full transition"><ArrowLeft className="w-5 h-5 text-slate-300" /></Link>
                    <h1 className="text-xl font-bold text-white">My Dashboard</h1>
                </div>
            </header>

            <main className="flex-1 max-w-7xl mx-auto w-full p-6 lg:p-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 text-white rounded-2xl p-6 shadow-lg flex flex-col justify-between relative overflow-hidden">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-semibold text-emerald-100">Token Balance</h3>
                            <Wallet className="opacity-50" />
                        </div>
                        <p className="text-4xl font-extrabold flex items-baseline gap-2">250 <span className="text-sm font-normal text-emerald-200">Tokens</span></p>
                        <div className="mt-4 pt-4 border-t border-emerald-400/30 flex gap-2">
                            <button className="bg-white/20 hover:bg-white/30 transition text-sm font-semibold rounded-lg px-4 py-2">Top Up</button>
                        </div>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                        <div className="flex items-center gap-3 mb-2 text-slate-400">
                            <Building className="w-5 h-5" /> My Businesses
                        </div>
                        <p className="text-3xl font-bold text-white">1</p>
                        <p className="text-sm text-amber-500 font-medium mt-2 bg-amber-500/20 rounded-lg p-2 inline-flex items-center gap-2 max-w-max">
                            1 Pending Approval
                        </p>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                        <div className="flex items-center gap-3 mb-2 text-slate-400">
                            <TrendingUp className="w-5 h-5" /> Profile Views
                        </div>
                        <p className="text-3xl font-bold text-white">124</p>
                        <p className="text-sm text-green-500 font-medium mt-2 bg-green-500/20 rounded-lg p-2 inline-flex items-center gap-2 max-w-max">
                            +14% this week
                        </p>
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
                        <div className="flex items-center gap-3 mb-2 text-slate-400">
                            <Activity className="w-5 h-5" /> Level
                        </div>
                        <p className="text-3xl font-bold text-white">UMKM</p>
                        <p className="text-sm text-blue-500 font-medium mt-2 bg-blue-500/20 rounded-lg p-2 inline-flex items-center gap-2 max-w-max">
                            Upgrade Premium (1000 Tok)
                        </p>
                    </div>
                </div>

                <h2 className="text-2xl text-white mb-6 font-semibold">Premium Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="border border-slate-800 bg-slate-900 shadow-sm hover:shadow transition p-6 rounded-2xl flex items-start gap-4">
                        <div className="bg-purple-500/20 text-purple-400 p-3 rounded-xl"><PieChart /></div>
                        <div>
                            <h4 className="font-bold text-white text-lg">AI Economic Insight</h4>
                            <p className="text-sm text-slate-400 mt-1 mb-3">Dapatkan peta cluster dan densitas kompetitor usahamu (500 Tokens).</p>
                            <button className="bg-purple-500/20 text-purple-300 hover:bg-purple-500/40 px-4 py-2 font-medium text-sm rounded-lg transition">Unlock Analysis</button>
                        </div>
                    </div>

                    <div className="border border-emerald-500/30 bg-emerald-500/10 shadow-sm hover:shadow transition p-6 rounded-2xl flex items-start gap-4">
                        <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-xl"><MapPin /></div>
                        <div>
                            <h4 className="font-bold text-white text-lg">Promosikan Lokasi</h4>
                            <p className="text-sm text-slate-400 mt-1 mb-3">Tampilkan pin usahamu lebih besar dan diatas kompetitor (100 Tokens).</p>
                            <button className="bg-emerald-600 text-white hover:bg-emerald-500 px-4 py-2 font-medium text-sm rounded-lg transition">Promote Now</button>
                        </div>
                    </div>
                </div>

            </main>
        </div>
    );
}
