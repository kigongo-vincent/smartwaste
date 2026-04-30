import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.heat";
import { getCollectionPoints, CollectionPoint } from "../../../api";

type MapProps = {
    data?: CollectionPoint[];
};

/** ======================
 * Heat Layer
 * ====================== */
const HeatLayer = ({ data }: { data: CollectionPoint[] }) => {
    const map = useMap();

    useEffect(() => {
        const points: [number, number, number][] = data.map((p) => {
            // intensity purely by clustering (no districts)
            let intensity = 0.2;

            if (p.lat > 0.345) intensity = 1.0;
            else if (p.lat > 0.300) intensity = 0.6;
            else intensity = 0.3;

            return [p.lat, p.lng, intensity];
        });

        const layer = (L as any).heatLayer(points, {
            radius: 45,
            blur: 25,
            max: 1.0,

            // 🔥 your requirement
            minOpacity: 0.4,

            // smooth gradient spectrum
            gradient: {
                0.0: "#1e3a8a", // deep blue (very low)
                0.2: "#2563eb", // blue
                0.4: "#22c55e", // green
                0.6: "#facc15", // yellow
                0.8: "#f97316", // orange
                1.0: "#dc2626", // red (high)
            },
        });

        layer.addTo(map);

        return () => {
            map.removeLayer(layer);
        };
    }, [data, map]);

    return null;
};

/** ======================
 * Legend (Tailwind UI)
 * ====================== */
const Legend = () => {
    return (
        <div className="absolute bottom-4 right-4 z-[1000] bg-white/90 backdrop-blur-md shadow-lg rounded-xl p-4 w-44">
            <div className="text-sm font-semibold mb-2 text-gray-800">
                Trash Density
            </div>

            {/* Gradient bar */}
            <div className="h-3 w-full rounded-full bg-gradient-to-r from-blue-900 via-blue-500 via-green-500 via-yellow-400 via-orange-500 to-red-600" />

            {/* Labels */}
            <div className="flex justify-between text-[10px] text-gray-600 mt-2">
                <span>Low</span>
                <span>Med</span>
                <span>High</span>
            </div>
        </div>
    );
};

/** ======================
 * Main Map
 * ====================== */
const Map: React.FC<MapProps> = ({ data = [] }) => {
    const [collections, setCollections] = useState<CollectionPoint[]>(data);

    const center: [number, number] = [0.3476, 32.5825];

    useEffect(() => {
        const fetchCollectionPoints = async () => {
            try {
                const response = await getCollectionPoints();
                setCollections(response.data);
            } catch (error) {
                console.error('Failed to fetch collection points:', error);
            }
        };
        fetchCollectionPoints();
    }, []);

    return (
        <div className="relative w-full h-[500px] rounded-2xl overflow-hidden">
            <MapContainer
                center={center}
                zoom={13}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                <HeatLayer data={collections} />
            </MapContainer>

            {/* 🔥 Tailwind legend overlay */}
            <Legend />
        </div>
    );
};

export default Map;