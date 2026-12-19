"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import data from "../public/surface.json";
const Chart = dynamic(() => import("./VolatilityChart"), {
  ssr: false,
  loading: () => (
    <div className="grid place-items-center h-full">Loading chart…</div>
  ),
});
export default function Explorer() {
  const [view, setView] = useState<"surface" | "heatmap">("surface");
  return (
    <figure
      id="figure"
      className="rounded-2xl border border-stone-300 bg-white shadow-sm overflow-hidden"
    >
      <div className="flex gap-3 flex-wrap justify-between items-center px-6 pt-5">
        <div className="flex items-center gap-3">
          <small>Fig. 01</small>
          <strong>Annualized IV (%)</strong>
        </div>
        <div className="bg-stone-100 rounded-lg text-sm p-1">
          <button
            aria-pressed={view === "surface"}
            onClick={() => setView("surface")}
          >
            3D surface
          </button>
          <button
            aria-pressed={view === "heatmap"}
            onClick={() => setView("heatmap")}
          >
            Heatmap
          </button>
        </div>
      </div>
      <div className="h-[clamp(340px,42vw,500px)]">
        <Chart view={view} grid={data} />
      </div>
      <figcaption className="flex justify-between gap-3 text-sm text-slate-600 border-t border-stone-200 px-6 py-4">
        <span>
          {view === "surface"
            ? "Drag to rotate · Hover for values"
            : "Hover for values"}
        </span>
        <a
          download
          href="/surface.json"
          className="text-teal-800 font-semibold"
        >
          Download JSON ↓
        </a>
      </figcaption>
    </figure>
  );
}
