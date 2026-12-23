"use client";

import { useEffect } from "react";
import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    GeoJSON,
    useMap,
} from "react-leaflet";
import L from "leaflet";
import type { FeatureCollection } from "geojson";

type Coordinates = {
    lat: number;
    lon: number;
};

type RouteMapProps = {
    pickup: Coordinates;
    dropoff: Coordinates;
    route: FeatureCollection;
};

const pickupIcon = L.divIcon({
    className: "",
    html: `<div style="width:18px;height:18px;background:#E11D48;border:4px solid white;border-radius:50%;box-shadow:0 2px 8px #0005"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
});

const dropoffIcon = L.divIcon({
    className: "",
    html: `<div style="width:18px;height:18px;background:#E11D48;border:4px solid white;border-radius:50%;box-shadow:0 2px 8px #0005"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
});

function FitRoute({ route }: { route: FeatureCollection }) {
    const map = useMap();

    useEffect(() => {
        const bounds = L.geoJSON(route).getBounds();

        if (bounds.isValid()) {
            map.fitBounds(bounds, { padding: [40, 40] });
        }
    }, [map, route]);

    return null;
}

export default function RouteMap({ pickup, dropoff, route }: RouteMapProps) {
    return (
        <div className="overflow-hidden border border-[#D9DFDA]">
            <MapContainer
                center={[pickup.lat, pickup.lon]}
                zoom={12}
                scrollWheelZoom={false}
                className="h-80 w-full z-0"
            >
                <TileLayer
                    attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors © <a href="https://www.geoapify.com/">Geoapify</a>'
                    url={`https://maps.geoapify.com/v1/tile/osm-carto/{z}/{x}/{y}.png?apiKey=${process.env.NEXT_PUBLIC_GEOAPIFY_API_KEY}`}
                />

                <Marker position={[pickup.lat, pickup.lon]} icon={pickupIcon}>
                    <Popup>Pickup Location</Popup>
                </Marker>

                <Marker position={[dropoff.lat, dropoff.lon]} icon={dropoffIcon}>
                    <Popup>Drop-off Location</Popup>
                </Marker>

                <GeoJSON
                    data={route}
                    style={{
                        color: "#E11D48",
                        weight: 5,
                        opacity: 0.85,
                    }}
                />

                <FitRoute route={route} />
            </MapContainer>
        </div>
    );
}