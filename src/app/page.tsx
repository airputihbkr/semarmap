import Link from 'next/link';
import { MapPin, TrendingUp, HandCoins, Building2, Search } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col text-slate-200">
      <header className="p-6 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <MapPin className="text-emerald-500 w-8 h-8" />
          <h1 className="text-2xl font-bold text-white tracking-tight">SEMAR<span className="text-emerald-500">-MAP</span></h1>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
          <Link href="/map" className="hover:text-emerald-400 transition">Explore Map</Link>
          <Link href="/add-business" className="hover:text-emerald-400 transition">Register Business</Link>
          <Link href="/dashboard" className="hover:text-emerald-400 transition">Dashboard</Link>
          <Link href="/admin" className="hover:text-emerald-400 transition">Gov/Admin</Link>
        </nav>
        <Link href="/map" className="md:hidden bg-emerald-600 text-white px-4 py-2 rounded-full font-medium shadow-md">
          Explore
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-3xl mx-auto relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full -z-10 pointer-events-none"></div>
        <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          Smart Economic <br /><span className="text-emerald-400">Micro Area</span> Map
        </h2>
        <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
          Platform WebGIS inovatif Kota Semarang. Jelajahi potensi UMKM, Kuliner, dan Ekonomi Kreatif lokal dalam satu peta interaktif cerdas.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Link href="/map" className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-emerald-500/20 transition-all transform hover:-translate-y-1">
            <Search className="w-5 h-5" /> Jelajahi Peta Ekonomi
          </Link>
          <Link href="/add-business" className="flex items-center justify-center gap-2 bg-slate-800 text-emerald-400 border border-slate-700 hover:border-emerald-500 hover:bg-slate-800/80 px-8 py-4 rounded-full font-bold text-lg shadow-sm transition-all">
            <Building2 className="w-5 h-5" /> Daftarkan Usaha Anda
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-8 w-full">
          <div className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-800 flex flex-col items-center">
            <div className="bg-emerald-500/20 p-3 rounded-xl mb-4 text-emerald-400"><TrendingUp /></div>
            <h3 className="font-bold text-white">Tingkatkan Visibilitas</h3>
            <p className="text-sm text-slate-400 mt-2">Ribuan warga bisa menemukan usahamu dengan mudah.</p>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-800 flex flex-col items-center">
            <div className="bg-teal-500/20 p-3 rounded-xl mb-4 text-teal-400"><MapPin /></div>
            <h3 className="font-bold text-white">Pemetaan Cluster AI</h3>
            <p className="text-sm text-slate-400 mt-2">Dapatkan analis lokasi menggunakan K-Means clustering.</p>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-slate-800 flex flex-col items-center">
            <div className="bg-emerald-500/20 p-3 rounded-xl mb-4 text-emerald-400"><HandCoins /></div>
            <h3 className="font-bold text-white">Token Ekosistem</h3>
            <p className="text-sm text-slate-400 mt-2">TopUp Token, Promosikan Usahamu di Spot Eksklusif.</p>
          </div>
        </div>
      </main>

      <footer className="text-center py-8 text-slate-600 text-sm">
        SEMAR-MAP &copy; {new Date().getFullYear()} – Prototype Smart City Semarang
      </footer>
    </div>
  );
}
