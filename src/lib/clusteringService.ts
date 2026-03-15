// Basic K-Means Clustering implementation for Lat/Lng Points
export interface ClusterPoint {
    latitude: number;
    longitude: number;
    [key: string]: any;
}

export interface Cluster {
    centroid: { latitude: number; longitude: number };
    points: ClusterPoint[];
}

const distance = (p1: ClusterPoint | { latitude: number; longitude: number }, p2: ClusterPoint | { latitude: number; longitude: number }) => {
    const dLat = p1.latitude - p2.latitude;
    const dLng = p1.longitude - p2.longitude;
    return Math.sqrt(dLat * dLat + dLng * dLng); // Simple Euclidean for short distances (Semarang level)
};

export const kmeansCluster = (points: ClusterPoint[], k: number, maxIterations: number = 100): Cluster[] => {
    if (points.length <= k) {
        return points.map(p => ({ centroid: { latitude: p.latitude, longitude: p.longitude }, points: [p] }));
    }

    // Pick random k points as initial centroids
    let centroids = points.slice(0, k).map(p => ({ latitude: p.latitude, longitude: p.longitude }));
    let clusters: Cluster[] = Array.from({ length: k }, () => ({ centroid: { latitude: 0, longitude: 0 }, points: [] }));

    for (let iter = 0; iter < maxIterations; iter++) {
        // Clear clusters
        clusters.forEach(c => (c.points = []));

        // Assign points to nearest centroid
        points.forEach(p => {
            let minDist = Infinity;
            let clusterIdx = 0;
            centroids.forEach((centroid, idx) => {
                const d = distance(p, centroid);
                if (d < minDist) {
                    minDist = d;
                    clusterIdx = idx;
                }
            });
            clusters[clusterIdx].points.push(p);
        });

        // Recalculate centroids
        let changed = false;
        for (let i = 0; i < k; i++) {
            const cluster = clusters[i];
            if (cluster.points.length === 0) continue;

            const newLat = cluster.points.reduce((sum, p) => sum + p.latitude, 0) / cluster.points.length;
            const newLng = cluster.points.reduce((sum, p) => sum + p.longitude, 0) / cluster.points.length;

            if (newLat !== centroids[i].latitude || newLng !== centroids[i].longitude) {
                changed = true;
                centroids[i] = { latitude: newLat, longitude: newLng };
            }
        }

        if (!changed) break; // Converged
    }

    // Apply final centroids to clusters struct
    for (let i = 0; i < k; i++) {
        clusters[i].centroid = centroids[i];
    }

    return clusters.filter(c => c.points.length > 0);
};
