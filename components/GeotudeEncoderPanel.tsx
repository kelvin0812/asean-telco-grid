"use client";

import { useEffect, useMemo, useState } from "react";
import { encode, decode, cellSizeMeters } from "@/lib/geotude";

const PRESETS = [
  { label: "Kuala Lumpur, MY", lat: 3.106254, lng: 101.630517 },
  { label: "Jakarta, ID", lat: -6.208763, lng: 106.845599 },
  { label: "Manila, PH", lat: 14.599512, lng: 120.98422 },
  { label: "Bangkok, TH", lat: 13.756331, lng: 100.501765 },
  { label: "Hanoi, VN", lat: 21.028511, lng: 105.804817 },
];

export default function GeotudeEncoderPanel({
  onResult,
}: {
  onResult?: (gridId: string, lat: number, lng: number) => void;
}) {
  const [lat, setLat] = useState(PRESETS[0].lat);
  const [lng, setLng] = useState(PRESETS[0].lng);
  const [latInput, setLatInput] = useState(String(PRESETS[0].lat));
  const [lngInput, setLngInput] = useState(String(PRESETS[0].lng));
  const [error, setError] = useState<string | null>(null);

  const result = useMemo(() => {
    try {
      const address = encode(lat, lng);
      const anchor = decode(address.gridId);
      const size = cellSizeMeters(lat);
      setError(null);
      return { address, anchor, size };
    } catch (e) {
      setError((e as Error).message);
      return null;
    }
  }, [lat, lng]);

  useEffect(() => {
    if (result) onResult?.(result.address.gridId, lat, lng);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  function applyInputs() {
    const parsedLat = parseFloat(latInput);
    const parsedLng = parseFloat(lngInput);
    if (Number.isNaN(parsedLat) || Number.isNaN(parsedLng)) {
      setError("Enter valid numeric latitude/longitude");
      return;
    }
    setLat(parsedLat);
    setLng(parsedLng);
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-white">Geotude Encoder</h2>
        <span className="font-mono text-xs text-white/40">GT_0 = 500·⌊90−lat⌋ + ⌊lng+180⌋ + 10000</span>
      </div>
      <p className="mt-2 text-sm text-white/50">
        Enter any WGS84 coordinate to see its live 5+2+2+2+2 Geotude address and reverse-geocoded
        10×10m cell anchor.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => {
              setLat(p.lat);
              setLng(p.lng);
              setLatInput(String(p.lat));
              setLngInput(String(p.lng));
            }}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition ${
              lat === p.lat && lng === p.lng
                ? "border-accent bg-accent/10 text-accent"
                : "border-white/10 text-white/50 hover:border-white/30"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <label className="block">
          <span className="text-xs text-white/40">Latitude</span>
          <input
            value={latInput}
            onChange={(e) => setLatInput(e.target.value)}
            onBlur={applyInputs}
            onKeyDown={(e) => e.key === "Enter" && applyInputs()}
            className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-mono text-sm text-white outline-none focus:border-accent"
            inputMode="decimal"
          />
        </label>
        <label className="block">
          <span className="text-xs text-white/40">Longitude</span>
          <input
            value={lngInput}
            onChange={(e) => setLngInput(e.target.value)}
            onBlur={applyInputs}
            onKeyDown={(e) => e.key === "Enter" && applyInputs()}
            className="mt-1 w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-mono text-sm text-white outline-none focus:border-accent"
            inputMode="decimal"
          />
        </label>
      </div>

      {error && <p className="mt-3 text-xs text-danger">{error}</p>}

      {result && (
        <div className="mt-6 space-y-4">
          <div className="rounded-xl bg-black/30 p-4">
            <div className="text-xs text-white/40">Machine-to-machine grid_id</div>
            <div className="mt-1 break-all font-mono text-xl text-accent">{result.address.gridId}</div>
          </div>

          <GridBreakdown gt0={result.address.gt0} subCells={result.address.subCells} />

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div className="text-xs text-white/40">Reverse geocode (NW anchor)</div>
              <div className="mt-1 font-mono text-white/80">
                {result.anchor.lat.toFixed(4)}, {result.anchor.lng.toFixed(4)}
              </div>
            </div>
            <div>
              <div className="text-xs text-white/40">Cell footprint</div>
              <div className="mt-1 font-mono text-white/80">
                {result.size.widthM.toFixed(1)}m × {result.size.heightM.toFixed(1)}m
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function GridBreakdown({ gt0, subCells }: { gt0: number; subCells: string[] }) {
  return (
    <div>
      <div className="text-xs text-white/40">Hierarchical decimal interleaving</div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-sm">
        <span className="rounded-md bg-accent/15 px-2 py-1 text-accent">{gt0}</span>
        <span className="text-white/20">1° cell</span>
        {subCells.map((c, i) => (
          <span key={i} className="ml-2 flex items-center gap-1.5">
            <span className="rounded-md bg-white/5 px-2 py-1 text-white/70">{c}</span>
            <span className="text-[10px] text-white/25">10⁻{i + 1}°</span>
          </span>
        ))}
      </div>
    </div>
  );
}
