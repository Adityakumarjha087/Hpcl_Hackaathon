"use client";

import dynamic from "next/dynamic";

import type { Port, RefineryLink } from "@/data/logistics";

// Leaflet needs `window`, so the map renders in the browser only
const PortMapInner = dynamic(() => import("./PortMapInner"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center rounded-2xl bg-bg-soft">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-line border-t-brand" />
    </div>
  ),
});

export function PortMap(props: { ports: Port[]; refineries: RefineryLink[] }) {
  return <PortMapInner {...props} />;
}
