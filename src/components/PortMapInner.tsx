"use client";

import "leaflet/dist/leaflet.css";

import { CircleMarker, MapContainer, Polyline, Popup, TileLayer, Tooltip } from "react-leaflet";

import { useThemeMode } from "@/context/ThemeContext";
import type { Port, RefineryLink } from "@/data/logistics";
import { utilizationStatus } from "@/lib/utilization";

type Props = {
  ports: Port[];
  refineries: RefineryLink[];
};

// Esri canvas basemaps (no API key needed), one per theme
const tiles = {
  light: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
  dark: "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}",
};

export default function PortMapInner({ ports, refineries }: Props) {
  const { theme } = useThemeMode();
  const byId = Object.fromEntries(ports.map((p) => [p.id, p]));

  return (
    <MapContainer
      // Fit all terminals and refineries; whole zoom levels avoid seams between tiles
      bounds={[...ports.map((p) => [p.lat, p.lng] as [number, number]), ...refineries.map((r) => [r.lat, r.lng] as [number, number])]}
      boundsOptions={{ padding: [30, 30] }}
      zoomSnap={1}
      scrollWheelZoom={false}
      className="h-full w-full"
      attributionControl
    >
      <TileLayer
        key={theme}
        url={tiles[theme]}
        attribution="Tiles &copy; Esri, HERE, Garmin, &copy; OpenStreetMap contributors"
        maxZoom={16}
      />

      {/* Pipeline / rail links from each refinery to its preferred ports */}
      {refineries.flatMap((ref) =>
        ref.preferredPorts
          .map((id) => byId[id])
          .filter(Boolean)
          .map((port) => (
            <Polyline
              key={`${ref.refinery}-${port.id}`}
              positions={[
                [port.lat, port.lng],
                [ref.lat, ref.lng],
              ]}
              pathOptions={{ color: theme === "dark" ? "#22d3ee" : "#0891b2", weight: 2, dashArray: "6 6", opacity: 0.7 }}
            />
          )),
      )}

      {refineries.map((ref) => (
        <CircleMarker
          key={ref.refinery}
          center={[ref.lat, ref.lng]}
          radius={7}
          pathOptions={{ color: theme === "dark" ? "#a78bfa" : "#7c3aed", fillOpacity: 0.9, weight: 2 }}
        >
          <Tooltip direction="top">{ref.refinery}</Tooltip>
        </CircleMarker>
      ))}

      {ports.map((port) => {
        const status = utilizationStatus(port);
        return (
          <CircleMarker
            key={port.id}
            center={[port.lat, port.lng]}
            radius={6 + port.capacityMtpa / 2.5}
            pathOptions={{ color: status.hex, fillColor: status.hex, fillOpacity: 0.35, weight: 2.5 }}
          >
            <Popup>
              <div className="min-w-48 space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted">Crude terminal</p>
                <p className="text-base font-semibold text-fg">{port.name}</p>
                <p className="text-xs text-muted">{port.city}</p>
                <p className="text-sm text-fg">
                  {port.utilizationMtpa} / {port.capacityMtpa} MTPA · <span style={{ color: status.hex }}>{status.label}</span>
                </p>
                <p className="text-sm text-fg">Landed cost ${port.landedCostUsdPerBbl.toFixed(1)}/bbl</p>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
