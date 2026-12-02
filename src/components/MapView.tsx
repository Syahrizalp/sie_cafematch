"use client";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { useEffect } from "react";

export type Pin = { n: number; name: string; lat: number; lng: number; pct: number };

function Fit({ pins }: { pins: Pin[] }) {
  const map = useMap();
  useEffect(() => {
    if (pins.length) map.fitBounds(pins.map((p) => [p.lat, p.lng] as [number, number]), { padding: [30, 30], maxZoom: 15 });
  }, [pins, map]);
  return null;
}

export default function MapView({ pins }: { pins: Pin[] }) {
  return (
    <MapContainer center={[-7.2575, 112.7521]} zoom={12} className="map-box">
      <TileLayer
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
        maxZoom={19}
      />
      {pins.map((p) => (
        <Marker
          key={p.n}
          position={[p.lat, p.lng]}
          icon={L.divIcon({ className: "", html: `<div class="pin${p.n === 1 ? " first" : ""}">${p.n}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] })}
        >
          <Popup>
            <b>{p.n}. {p.name}</b>
            <br />
            <span className="pop-pct">Kecocokan {p.pct}%</span>
          </Popup>
        </Marker>
      ))}
      <Fit pins={pins} />
    </MapContainer>
  );
}
