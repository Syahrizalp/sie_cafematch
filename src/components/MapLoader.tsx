"use client";
import dynamic from "next/dynamic";
import type { Pin } from "./MapView";

const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => <div className="map-box" />,
});

export default function MapLoader({ pins }: { pins: Pin[] }) {
  return <MapView pins={pins} />;
}
