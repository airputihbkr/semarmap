"use client";

import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Disables SSR for the Map since leaflet utilizes window/document interfaces.
const DynamicMap = dynamic(() => import('@/components/Map').then(mod => mod.default), {
    ssr: false,
    loading: () => <div className="w-full h-full bg-slate-100 animate-pulse rounded-xl flex items-center justify-center">Loading Map...</div>
});

export default function MapContainer(props: any) {
    return (
        <Suspense fallback={<div>Loading Area...</div>}>
            <DynamicMap {...props} />
        </Suspense>
    );
}
