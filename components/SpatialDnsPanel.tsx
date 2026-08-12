"use client";

import { useState } from "react";
import { generateAlias, isValidAlias } from "@/lib/geotude";

const SEED_REGISTRY: Record<string, string> = {
  "###klyp5m": "53281.86.93.30.75",
};

export default function SpatialDnsPanel({ activeGridId }: { activeGridId: string }) {
  const [registry, setRegistry] = useState<Record<string, string>>(SEED_REGISTRY);
  const [lookupAlias, setLookupAlias] = useState("###klyp5m");
  const [lookupResult, setLookupResult] = useState<string | null | undefined>(undefined);
  const [newAlias, setNewAlias] = useState("");
  const [registerMsg, setRegisterMsg] = useState<string | null>(null);

  function handleLookup() {
    const key = lookupAlias.trim().toLowerCase();
    setLookupResult(registry[key] ?? null);
  }

  function handleLookupInput(value: string) {
    setLookupAlias(value);
    setLookupResult(undefined);
  }

  function handleRegister() {
    const alias = (newAlias.trim() || generateAlias()).toLowerCase();
    if (!isValidAlias(alias)) {
      setRegisterMsg("Alias must look like ###abcdef (3–7 lowercase letters/digits)");
      return;
    }
    setRegistry((prev) => ({ ...prev, [alias]: activeGridId }));
    setRegisterMsg(`Registered ${alias} → ${activeGridId}`);
    setNewAlias("");
  }

  return (
    <div className="card p-6">
      <h2 className="text-lg font-medium text-white">Human Spatial DNS</h2>
      <p className="mt-2 text-sm text-white/50">
        A stateless <code className="text-accent">###abcdef</code> alias registry (credit: Thevesh Theva)
        resolving to the numeric grid_id — a spatial URL. This registry is seeded client-side for the demo;
        in production it is backed by <code className="text-accent">dns_registry</code> in{" "}
        <code className="text-accent">schema.sql</code>.
      </p>

      <div className="mt-5 space-y-2">
        <span className="text-xs text-white/40">Resolve an alias</span>
        <div className="flex gap-2">
          <input
            value={lookupAlias}
            onChange={(e) => handleLookupInput(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-mono text-sm text-white outline-none focus:border-accent"
            placeholder="###klyp5m"
          />
          <button
            onClick={handleLookup}
            className="shrink-0 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-ink hover:brightness-110"
          >
            Resolve
          </button>
        </div>
        {lookupResult !== undefined && (
          <div className="rounded-lg bg-black/30 p-3 font-mono text-sm">
            {lookupResult ? (
              <>
                <span className="text-white/40">→</span> <span className="text-accent">{lookupResult}</span>
              </>
            ) : (
              <span className="text-white/40">No registration found for that alias.</span>
            )}
          </div>
        )}
      </div>

      <div className="mt-6 space-y-2 border-t border-white/5 pt-5">
        <span className="text-xs text-white/40">
          Register a new alias for the coordinate above (<span className="text-accent">{activeGridId}</span>)
        </span>
        <div className="flex gap-2">
          <input
            value={newAlias}
            onChange={(e) => setNewAlias(e.target.value)}
            placeholder="###yourname (blank = random)"
            className="w-full rounded-lg border border-white/10 bg-black/30 px-3 py-2 font-mono text-sm text-white outline-none focus:border-accent"
          />
          <button
            onClick={handleRegister}
            className="shrink-0 rounded-lg border border-accent/40 px-4 py-2 text-sm font-semibold text-accent hover:bg-accent/10"
          >
            Register
          </button>
        </div>
        {registerMsg && <p className="text-xs text-white/50">{registerMsg}</p>}
      </div>

      <div className="mt-6 border-t border-white/5 pt-5">
        <span className="text-xs text-white/40">Registry ({Object.keys(registry).length})</span>
        <ul className="mt-2 max-h-32 space-y-1 overflow-y-auto font-mono text-xs">
          {Object.entries(registry).reverse().map(([alias, gridId]) => (
            <li key={alias} className="flex justify-between gap-2 text-white/60">
              <span className="text-accent/90">{alias}</span>
              <span className="truncate text-white/40">{gridId}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
