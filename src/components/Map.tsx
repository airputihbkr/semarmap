"use client";

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { kmeansCluster } from '@/lib/clusteringService';

// Fix for default marker icons in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Custom Icon for Clusters
const clusterIcon = L.divIcon({
    html: '<div class="w-8 h-8 rounded-full bg-orange-500 opacity-80 flex items-center justify-center text-white font-bold opacity-75 animate-pulse border-white border-2">C</div>',
    className: '',
    iconSize: [32, 32],
    iconAnchor: [16, 16]
});

export default function MapComponent({ businesses, showClusters = false }: { businesses: any[], showClusters?: boolean }) {
    const semarangCenter = [-6.9932, 110.4203];
    const [clusters, setClusters] = useState<{ centroid: { latitude: number, longitude: number }, points: any[] }[]>([]);

    useEffect(() => {
        if (showClusters && businesses.length > 0) {
            // Calculate 3 clusters for simple analytics
            const result = kmeansCluster(businesses, 3);
            setClusters(result);
        } else {
            setClusters([]);
        }
    }, [showClusters, businesses]);

    return (
        <div className="w-full h-full rounded-xl overflow-hidden shadow-lg border border-gray-100 z-0 relative">
            <MapContainer center={[semarangCenter[0], semarangCenter[1]] as any} zoom={13} className="w-full h-full" style={{ height: "100%", zIndex: 0 }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {/* Regular Business Markers */}
                {!showClusters && businesses.map((business) => (
                    <Marker
                        key={business.id}
                        position={[business.latitude, business.longitude]}
                    >
                        <Popup>
                            <div className="p-1">
                                <h3 className="font-bold text-md text-emerald-800">{business.name}</h3>
                                <span className="inline-block bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded my-1">
                                    {business.category}
                                </span>
                                <p className="text-sm mt-1">{business.description}</p>
                                <p className="text-xs text-gray-500 mt-1">{business.address}</p>
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {/* Cluster Markers */}
                {showClusters && clusters.map((cluster, i) => (
                    <Marker
                        key={'cluster-' + i}
                        position={[cluster.centroid.latitude, cluster.centroid.longitude]}
                        icon={clusterIcon}
                    >
                        <Popup>
                            <div className="p-2">
                                <h3 className="font-bold text-orange-800">Cluster Center {i + 1}</h3>
                                <p className="text-sm">Total Businesses: {cluster.points.length}</p>
                                <div className="mt-2 max-h-32 overflow-y-auto">
                                    {cluster.points.map(p => (
                                        <div key={p.id} className="text-xs border-b py-1">{p.name} ({p.category})</div>
                                    ))}
                                </div>
                            </div>
                        </Popup>
                    </Marker>
                ))}

                {showClusters && clusters.map((cluster, i) =>
                    cluster.points.map((p, j) => (
                        <Marker
                            key={'cluster-p-' + j}
                            position={[p.latitude, p.longitude]}
                            opacity={0.6}
                        >
                        </Marker>
                    ))
                )}

            </MapContainer>
        </div>
    );
}
