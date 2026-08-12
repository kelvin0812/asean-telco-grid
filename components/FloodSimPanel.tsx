"use client";

import { useMemo, useState } from "react";
import { simulateFlood, StormIntensity } from "@/lib/floodSim";

const INTENSITIES: { key: StormIntensity; label: string }[] = [
  { key: "mild", label: "Mild storm" },
  { key: "moderate", label: "Moderate storm" },
  { key: "severe", label: "Severe storm" },
];

function riskColor(v: number): string {
  // teal (safe) -> amber -> red (breach)
  if (v < 0.35) return `rgba(34, 211, 200, ${0.15 + v * 0.5})`;
  if (v < 0.5) return `rgba(245, 158, 11, ${0.35 + v * 0.5})`;
  return `rgba(239, 68, 68, ${0.45 + v * 0.55})`;
}

export default function FloodSimPanel() {
  const [intensity, setIntensity] = useState<StormIntensity>("moderate");
  const [runId, setRunId] = useState(0);

  const result = useMemo(
    () => simulateFlood(intensity, 18, 6, 7 + runId),
    [intensity, runId]
  );

  const lastStep = result.timeline[result.timeline.length - 1];

  return (
    <div className="card p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-medium text-white">Flood Risk Simulator</h2>
        <span className="font-mono text-xs text-white/40">Spatial ConvLSTM · 6h sequence</span>
      </div>
      <p className="mt-2 text-sm text-white/50">
        A client-side illustration of the inference pipeline in{" "}
        <code className="text-accent">submission/flood_geoai_model.py</code>: rainfall, soil moisture, and
        river level rise across a 6-hour graticule sequence, and spatial autocorrelation is applied to
        predict a plot-level inundation boundary. This runs in your browser as a stylized simulation, not
        the trained PyTorch model.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {INTENSITIES.map((opt) => (
          <button
            key={opt.key}
            onClick={() => setIntensity(opt.key)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
              intensity === opt.key
                ? "border-accent bg-accent/10 text-accent"
                : "border-white/10 text-white/50 hover:border-white/30"
            }`}
          >
            {opt.label}
          </button>
        ))}
        <button
          onClick={() => setRunId((n) => n + 1)}
          className="rounded-full border border-white/10 px-3 py-1.5 text-xs font-medium text-white/50 hover:border-white/30"
        >
          ↻ Re-run
        </button>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[auto_1fr]">
        <div>
          <div
            className="grid w-fit gap-[2px] rounded-lg bg-black/40 p-2"
            style={{ gridTemplateColumns: `repeat(${result.gridSize}, 12px)` }}
          >
            {result.riskGrid.flatMap((row, i) =>
              row.map((v, j) => (
                <div
                  key={`${i}-${j}`}
                  className="h-3 w-3 rounded-[2px]"
                  style={{ backgroundColor: riskColor(v) }}
                  title={`risk ${(v * 100).toFixed(0)}%`}
                />
              ))
            )}
          </div>
          <div className="mt-2 flex items-center gap-2 font-mono text-[10px] text-white/40">
            <span className="h-2 w-2 rounded-sm" style={{ background: "rgba(34,211,200,0.5)" }} />
            low
            <span className="ml-2 h-2 w-2 rounded-sm" style={{ background: "rgba(245,158,11,0.6)" }} />
            watch
            <span className="ml-2 h-2 w-2 rounded-sm" style={{ background: "rgba(239,68,68,0.8)" }} />
            breach
          </div>
        </div>

        <div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <Stat label="Rainfall (hr 6)" value={`${lastStep.rainfallMmHr} mm/hr`} />
            <Stat label="Soil moisture" value={`${lastStep.soilMoisturePct}%`} />
            <Stat label="River level" value={`${lastStep.riverLevelM} m`} />
          </div>

          <div className="mt-4 rounded-xl bg-black/30 p-4">
            <div className="text-xs text-white/40">Plot-level flood boundary detected</div>
            <div className="mt-1 font-mono text-3xl text-danger">
              {lastStep.breachPct.toFixed(1)}
              <span className="text-lg text-white/40">% of cells</span>
            </div>
          </div>

          <div className="mt-4">
            <div className="text-xs text-white/40">Breach % over the 6-hour sequence</div>
            <div className="mt-2 flex h-16 items-end gap-1.5">
              {result.timeline.map((step) => (
                <div key={step.hour} className="flex-1 text-center">
                  <div
                    className="mx-auto w-full rounded-t bg-accent/70"
                    style={{ height: `${Math.max(4, step.breachPct * 0.6)}px` }}
                  />
                  <div className="mt-1 font-mono text-[9px] text-white/30">h{step.hour}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-black/30 p-3">
      <div className="font-mono text-sm text-white/80">{value}</div>
      <div className="mt-1 text-[10px] text-white/40">{label}</div>
    </div>
  );
}
