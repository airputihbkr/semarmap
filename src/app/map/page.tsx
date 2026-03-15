"use client";

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowLeft, Layers, MapPin, Search, Filter, X } from 'lucide-react';
import { getBusinesses } from '@/lib/supabaseClient';

const DynamicMap = dynamic(() => import('@/components/Map'), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-100 animate-pulse rounded-xl flex items-center justify-center text-gray-400 font-medium">Loading Interactive Map...</div>
});

export default function MapPage() {
    const [businesses, setBusinesses] = useState<any[]>([]);
    const [filtered, setFiltered] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('All');
    const [showClusters, setShowClusters] = useState(false);
    const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

    useEffect(() => {
        async function fetchMapData() {
            const data = await getBusinesses();
            setBusinesses(data);
            setFiltered(data);
            setLoading(false);
        }
        fetchMapData();
    }, []);

    useEffect(() => {
        let result = businesses;
        if (category !== 'All') result = result.filter(b => b.category === category);
        if (search) result = result.filter(b => b.name.toLowerCase().includes(search.toLowerCase()));
        setFiltered(result);
    }, [search, category, businesses]);

    return (
        <div className="flex flex-col h-screen bg-slate-950 text-slate-200">
            {/* Header */}
            <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shadow-sm z-10 w-full relative">
                <div className="flex items-center gap-2 sm:gap-4">
                    <Link href="/" className="p-2 hover:bg-slate-800 rounded-full transition"><ArrowLeft className="w-5 h-5 text-slate-300" /></Link>
                    <h1 className="text-lg md:text-xl font-bold text-white flex items-center gap-1 md:gap-2"><MapPin className="text-emerald-500 w-5 h-5 md:w-6 md:h-6" /> <span className="hidden sm:inline">SEMAR-MAP</span></h1>
                </div>
                <div className="flex items-center gap-2 sm:gap-4">
                    <div className="relative">
                        <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-9 pr-3 py-2 bg-slate-800 text-white placeholder-slate-500 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 w-32 sm:w-48 md:w-64 transition-all"
                        />
                    </div>
                    <button
                        onClick={() => setIsMobileFiltersOpen(true)}
                        className="md:hidden p-2 bg-slate-800 rounded-full text-slate-300 hover:text-white"
                    >
                        <Filter className="w-5 h-5" />
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <div className="flex-1 flex overflow-hidden">
                {/* Mobile Filter Overlay */}
                {isMobileFiltersOpen && (
                    <div className="fixed inset-0 bg-black/50 z-20 md:hidden" onClick={() => setIsMobileFiltersOpen(false)}></div>
                )}

                {/* Sidebar Filter */}
                <aside className={`w-72 bg-slate-950 border-r border-slate-800 flex flex-col z-30 shadow-xl shadow-slate-900/50 absolute md:relative h-full transition-transform ${isMobileFiltersOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
                    <div className="p-6 flex-1 overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="font-bold text-white flex items-center gap-2"><Layers className="w-5 h-5" /> Filters</h2>
                            <button className="md:hidden p-1 text-slate-400 hover:text-white" onClick={() => setIsMobileFiltersOpen(false)}>
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="mb-6">
                            <label className="text-sm font-medium text-slate-400 mb-2 block">Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="w-full bg-slate-900 text-white border border-slate-700 rounded-lg px-3 py-2 text-sm focus:ring-emerald-500 focus:border-emerald-500"
                            >
                                <option value="All">All Categories</option>
                                <option value="UMKM">UMKM</option>
                                <option value="Culinary">Culinary</option>
                                <option value="Services">Services</option>
                                <option value="Crafts">Crafts</option>
                            </select>
                        </div>

                        <div className="mb-6">
                            <label className="text-sm font-medium text-slate-400 mb-2 block">Map Mode</label>
                            <div className="bg-slate-900 rounded-lg p-1 flex border border-slate-800">
                                <button
                                    onClick={() => setShowClusters(false)}
                                    className={`flex-1 py-1.5 text-xs font-medium rounded-md transition ${!showClusters ? 'bg-emerald-500/20 text-emerald-400 shadow-sm' : 'text-slate-500 hover:bg-slate-800'}`}
                                >Points</button>
                                <button
                                    onClick={() => setShowClusters(true)}
                                    className={`flex-1 py-1.5 text-xs font-medium rounded-md transition ${showClusters ? 'bg-orange-500/20 text-orange-400 shadow-sm' : 'text-slate-500 hover:bg-slate-800'}`}
                                >Clusters (AI)</button>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-800">
                            <p className="text-xs text-slate-500 mb-2">Showing {filtered.length} results</p>
                            <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-2">
                                {filtered.map(b => (
                                    <div key={b.id} className="bg-slate-900 p-3 rounded-lg border border-slate-800 shadow-sm hover:shadow text-sm">
                                        <p className="font-semibold text-white truncate">{b.name}</p>
                                        <p className="text-xs text-slate-400 truncate">{b.category}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Map View */}
                <div className="flex-1 relative p-4 bg-slate-950">
                    {loading ? (
                        <div className="w-full h-full bg-slate-900 rounded-xl flex items-center justify-center animate-pulse"><div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div></div>
                    ) : (
                        <DynamicMap businesses={filtered} showClusters={showClusters} />
                    )}
                </div>
            </div>
        </div>
    );
}
