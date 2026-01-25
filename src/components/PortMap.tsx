"use client";

import { useMemo, useState } from "react";
import {
  GoogleMap,
  InfoWindow,
  Marker,
  useJsApiLoader,
} from "@react-google-maps/api";

import type { Port } from "@/data/logistics";

type PortMapProps = {
  ports: Port[];
};

const mapContainer: React.CSSProperties = {
  width: "100%",
  height: "100%",
};

const getMarkerColor = (port: Port) => {
  const utilization = port.utilizationMtpa / port.capacityMtpa;
  if (utilization >= 0.85) return "#ef4444"; // high stress
  if (utilization >= 0.6) return "#f97316";
  if (utilization >= 0.4) return "#eab308";
  return "#22c55e";
};

const markerSvg = (color: string) => {
  const size = 48;
  return {
    url: `data:image/svg+xml;charset=UTF-8,<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 24 24' fill='none' stroke='${encodeURIComponent(
      color,
    )}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 21c-4-4-6-7-6-10a6 6 0 1 1 12 0c0 3-2 6-6 10z'/><circle cx='12' cy='11' r='2'/></svg>`,
    scaledSize: new window.google.maps.Size(40, 40),
    anchor: new window.google.maps.Point(20, 40),
  } as google.maps.Icon;
};

export function PortMap({ ports }: PortMapProps) {
  const [activePortId, setActivePortId] = useState<string | null>(null);

  const center = useMemo(() => {
    if (!ports.length) return { lat: 20.5937, lng: 78.9629 };
    const lat = ports.reduce((sum, p) => sum + p.lat, 0) / ports.length;
    const lng = ports.reduce((sum, p) => sum + p.lng, 0) / ports.length;
    return { lat, lng };
  }, [ports]);

  const googleMapsApiKey =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "";

  const { isLoaded, loadError } = useJsApiLoader({
    id: "hpcl-port-map",
    googleMapsApiKey,
  });

  if (!googleMapsApiKey) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center text-sm text-red-200">
        <p className="font-semibold text-red-100">Map API key missing</p>
        <p className="mt-2 text-red-200/80">
          Set <code className="px-1">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> in
          your <code className="px-1">.env.local</code> file to render the HPCL
          port network map.
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex h-full items-center justify-center rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-sm text-red-100">
        Failed to load Google Maps. Please verify the API key/domain settings.
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex h-full items-center justify-center rounded-2xl border border-white/5 bg-white/5">
        <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      </div>
    );
  }

  return (
    <div className="h-full rounded-2xl border border-white/10 bg-black/40 p-2">
      <GoogleMap
        mapContainerStyle={mapContainer}
        center={center}
        zoom={5.2}
        options={{
          disableDefaultUI: true,
          backgroundColor: "#020617",
        }}
      >
        {ports.map((port) => (
          <Marker
            key={port.id}
            position={{ lat: port.lat, lng: port.lng }}
            onClick={() => setActivePortId(port.id)}
            icon={markerSvg(getMarkerColor(port))}
          />
        ))}

        {ports.map((port) => {
          if (port.id !== activePortId) return null;
          const utilization = port.utilizationMtpa / port.capacityMtpa;
          const utilizationPercent = Math.round(utilization * 100);
          return (
            <InfoWindow
              key={port.id}
              position={{ lat: port.lat, lng: port.lng }}
              onCloseClick={() => setActivePortId(null)}
            >
              <div className="max-w-xs text-slate-900">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  HPCL Port
                </p>
                <h3 className="text-lg font-bold text-slate-900">{port.name}</h3>
                <p className="text-xs text-slate-500">{port.city}</p>
                <div className="mt-2 space-y-1 text-sm">
                  <p>
                    Capacity: <span className="font-medium">{port.capacityMtpa} MTPA</span>
                  </p>
                  <p>
                    Usage: <span className="font-medium">{port.utilizationMtpa} MTPA</span>
                  </p>
                  <p>
                    Landed Cost: $
                    <span className="font-medium">{port.landedCostUsdPerBbl.toFixed(1)}</span>
                    /bbl
                  </p>
                  <div className="rounded-lg bg-slate-100 p-2">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <span>Utilization</span>
                      <span>{utilizationPercent}%</span>
                    </div>
                    <div className="mt-1 h-2 rounded-full bg-slate-200">
                      <div
                        className="h-full rounded-full bg-slate-900"
                        style={{ width: `${Math.min(utilizationPercent, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-xs font-medium text-slate-600">
                  Pipelines: {port.pipelines.join(", ")}
                </p>
                <p className="mt-1 text-xs text-slate-500">{port.notes}</p>
              </div>
            </InfoWindow>
          );
        })}
      </GoogleMap>
    </div>
  );
}
