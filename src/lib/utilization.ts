import type { Port } from "@/data/logistics";

export type UtilizationStatus = {
  label: "Overloaded" | "Busy" | "Underused";
  /** Tailwind text colour class (theme aware) */
  text: string;
  /** Tailwind background class for the badge */
  badge: string;
  /** Fixed colour for the map and bars */
  hex: string;
  ratio: number;
};

/** Above 85% a port is overloaded, above 60% busy, otherwise it has spare room. */
export function utilizationStatus(port: Port): UtilizationStatus {
  const ratio = port.utilizationMtpa / port.capacityMtpa;
  if (ratio >= 0.85) return { label: "Overloaded", text: "text-danger", badge: "bg-danger/12", hex: "#ef4444", ratio };
  if (ratio >= 0.6) return { label: "Busy", text: "text-warn", badge: "bg-warn/12", hex: "#f59e0b", ratio };
  return { label: "Underused", text: "text-ok", badge: "bg-ok/12", hex: "#10b981", ratio };
}
