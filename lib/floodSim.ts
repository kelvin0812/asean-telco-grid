/**
 * Client-side illustrative simulation of the Spatial ConvLSTM flood
 * inference pipeline (see submission/flood_geoai_model.py for the real
 * PyTorch architecture). This is NOT a trained model running in the
 * browser — it reproduces the same input shape (rising rainfall / soil
 * moisture / river level over a 6-hour sequence, fed into a graticule
 * grid) and renders a plausible plot-level risk boundary so the pipeline
 * is easy to see end-to-end.
 */

export type StormIntensity = "mild" | "moderate" | "severe";

export interface FloodTimelineStep {
  hour: number;
  rainfallMmHr: number;
  soilMoisturePct: number;
  riverLevelM: number;
  breachPct: number;
}

export interface FloodSimResult {
  gridSize: number;
  timeline: FloodTimelineStep[];
  riskGrid: number[][]; // 0..1 per cell at the final timestep
  finalBreachPct: number;
}

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

function blur(grid: number[][]): number[][] {
  const n = grid.length;
  const out: number[][] = [];
  for (let i = 0; i < n; i++) {
    out.push([]);
    for (let j = 0; j < n; j++) {
      let sum = 0;
      let count = 0;
      for (let di = -1; di <= 1; di++) {
        for (let dj = -1; dj <= 1; dj++) {
          const ni = i + di;
          const nj = j + dj;
          if (ni >= 0 && ni < n && nj >= 0 && nj < n) {
            sum += grid[ni][nj];
            count++;
          }
        }
      }
      out[i].push(sum / count);
    }
  }
  return out;
}

function generateTerrainSusceptibility(gridSize: number, seed: number): number[][] {
  const rand = mulberry32(seed);
  let grid: number[][] = Array.from({ length: gridSize }, () =>
    Array.from({ length: gridSize }, () => rand())
  );
  // Multiple smoothing passes -> low-lying "watershed" blobs instead of pure noise
  for (let pass = 0; pass < 4; pass++) grid = blur(grid);
  // Normalize 0..1
  let min = Infinity;
  let max = -Infinity;
  grid.forEach((row) => row.forEach((v) => {
    if (v < min) min = v;
    if (v > max) max = v;
  }));
  return grid.map((row) => row.map((v) => (v - min) / (max - min || 1)));
}

const INTENSITY_MULTIPLIER: Record<StormIntensity, number> = {
  mild: 0.6,
  moderate: 1.0,
  severe: 1.5,
};

export function simulateFlood(
  intensity: StormIntensity = "moderate",
  gridSize = 18,
  timesteps = 6,
  seed = 7
): FloodSimResult {
  const mult = INTENSITY_MULTIPLIER[intensity];
  const terrain = generateTerrainSusceptibility(gridSize, seed);
  const noiseRand = mulberry32(seed * 31 + 1);

  const timeline: FloodTimelineStep[] = [];
  let riskGrid: number[][] = terrain;

  for (let t = 0; t < timesteps; t++) {
    const rainfall = (t + 1) * 5.0 * mult;
    const soil = clamp(60 + t * 5.0 * mult, 0, 100);
    const river = 1.5 + t * 0.5 * mult;

    const rainNorm = clamp(rainfall / 45, 0, 1);
    const soilNorm = clamp(soil / 100, 0, 1);
    const riverNorm = clamp(river / 6, 0, 1);
    const stress = 0.4 * rainNorm + 0.3 * soilNorm + 0.3 * riverNorm;

    let grid = terrain.map((row) =>
      row.map((susceptibility) => {
        const jitter = (noiseRand() - 0.5) * 0.06;
        return clamp(susceptibility * 0.5 + stress * 0.5 + jitter, 0, 1);
      })
    );
    grid = blur(grid);
    riskGrid = grid;

    let breachCount = 0;
    grid.forEach((row) => row.forEach((v) => { if (v > 0.5) breachCount++; }));
    const breachPct = (breachCount / (gridSize * gridSize)) * 100;

    timeline.push({
      hour: t + 1,
      rainfallMmHr: Math.round(rainfall * 10) / 10,
      soilMoisturePct: Math.round(soil * 10) / 10,
      riverLevelM: Math.round(river * 100) / 100,
      breachPct: Math.round(breachPct * 10) / 10,
    });
  }

  return {
    gridSize,
    timeline,
    riskGrid,
    finalBreachPct: timeline[timeline.length - 1].breachPct,
  };
}
