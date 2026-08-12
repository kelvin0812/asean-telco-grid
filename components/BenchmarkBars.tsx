const ROWS = [
  { label: "Legacy — ST_Contains(geom) float join", ms: 14.2, color: "bg-white/25" },
  { label: "ASEAN Telco Grid — B-tree string join", ms: 1.1, color: "bg-accent" },
];

const MAX_MS = 14.2;

export default function BenchmarkBars() {
  return (
    <div className="mt-6 space-y-4">
      {ROWS.map((row) => (
        <div key={row.label}>
          <div className="mb-1.5 flex items-baseline justify-between font-mono text-xs text-white/50">
            <span>{row.label}</span>
            <span className="text-white/80">{row.ms}ms</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/30">
            <div
              className={`h-full rounded-full ${row.color}`}
              style={{ width: `${(row.ms / MAX_MS) * 100}%` }}
            />
          </div>
        </div>
      ))}
      <p className="pt-1 font-mono text-xs text-accent">12.9× speedup on indexed grid-key joins</p>
    </div>
  );
}
