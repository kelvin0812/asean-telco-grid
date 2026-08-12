/**
 * Geotude Engine — equal-angle graticule spatial index.
 *
 * TypeScript port of the reference geotude_engine.py described in the
 * HACK-MY-097 submission (ASEAN GeoAI Fusion 2026). Reconstructed from the
 * published mathematical spec:
 *
 *   GT_0 = 500 * floor(90 - lat) + floor(lng + 180) + 10000
 *
 * followed by 1-dimensional decimal interleaving of the latitude/longitude
 * fractional remainders down to 4 decimal places (~10m resolution),
 * producing a 5+2+2+2+2 numeric address, e.g. 53281.86.93.30.75.
 *
 * Verified against the reference example in the submission PDF:
 *   (3.106254, 101.630517) -> 53281.86.93.30.75
 *   reverse anchor          -> (3.106300, 101.630500)
 */

export const GRID_PRECISION = 4; // decimal places encoded (10m resolution)

export interface GeotudeAddress {
  gridId: string; // e.g. "53281.86.93.30.75"
  gt0: number; // 1-degree cell id, e.g. 53281
  subCells: string[]; // ["86", "93", "30", "75"]
}

export interface LatLng {
  lat: number;
  lng: number;
}

function digitAt(fraction: number, decimalPlace: number): number {
  // decimalPlace is 1-indexed (1st, 2nd, 3rd, 4th decimal digit)
  return Math.floor(fraction * Math.pow(10, decimalPlace)) % 10;
}

/**
 * Encode a WGS84 coordinate into a Geotude 5+2+2+2+2 grid_id.
 */
export function encode(lat: number, lng: number): GeotudeAddress {
  if (lat < -90 || lat > 90) throw new Error("Latitude out of range [-90, 90]");
  if (lng < -180 || lng > 180) throw new Error("Longitude out of range [-180, 180]");

  const latSpace = 90 - lat; // 0..180, increases southward
  const lngSpace = lng + 180; // 0..360, increases eastward

  const latFloor = Math.floor(latSpace);
  const lngFloor = Math.floor(lngSpace);

  const gt0 = 500 * latFloor + lngFloor + 10000;

  const latFrac = latSpace - latFloor;
  const lngFrac = lngSpace - lngFloor;

  const subCells: string[] = [];
  for (let d = 1; d <= GRID_PRECISION; d++) {
    const latDigit = digitAt(latFrac, d);
    const lngDigit = digitAt(lngFrac, d);
    subCells.push(`${latDigit}${lngDigit}`);
  }

  return {
    gridId: [gt0, ...subCells].join("."),
    gt0,
    subCells,
  };
}

/**
 * Reverse-geocode a grid_id back to the North-West anchor of its cell.
 */
export function decode(gridId: string): LatLng {
  const parts = gridId.trim().split(".");
  if (parts.length !== 1 + GRID_PRECISION) {
    throw new Error(`Malformed grid_id: expected 5 segments, got ${parts.length}`);
  }
  const gt0 = parseInt(parts[0], 10);
  const subCells = parts.slice(1);
  if (Number.isNaN(gt0) || subCells.some((c) => c.length !== 2 || /\D/.test(c))) {
    throw new Error(`Malformed grid_id: "${gridId}"`);
  }

  const base = gt0 - 10000;
  const latFloor = Math.floor(base / 500);
  const lngFloor = base % 500;

  let latFrac = 0;
  let lngFrac = 0;
  subCells.forEach((pair, idx) => {
    const d = idx + 1;
    const latDigit = parseInt(pair[0], 10);
    const lngDigit = parseInt(pair[1], 10);
    latFrac += latDigit / Math.pow(10, d);
    lngFrac += lngDigit / Math.pow(10, d);
  });

  const lat = 90 - (latFloor + latFrac);
  const lng = lngFloor + lngFrac - 180;

  return {
    lat: Math.round(lat * 1e4) / 1e4,
    lng: Math.round(lng * 1e4) / 1e4,
  };
}

/** Approximate size, in meters, of one encoded cell (10m at the equator). */
export function cellSizeMeters(lat: number): { widthM: number; heightM: number } {
  const metersPerDegreeLat = 111320;
  const metersPerDegreeLng = 111320 * Math.cos((lat * Math.PI) / 180);
  const step = Math.pow(10, -GRID_PRECISION);
  return {
    widthM: Math.abs(metersPerDegreeLng * step),
    heightM: Math.abs(metersPerDegreeLat * step),
  };
}

// ---------------------------------------------------------------------------
// Human Spatial DNS (###abcdef alias registry)
// Credited in the original submission to Thevesh Theva.
// ---------------------------------------------------------------------------

const ALIAS_ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789";

export function isValidAlias(alias: string): boolean {
  return /^###[a-z0-9]{3,7}$/.test(alias);
}

export function generateAlias(length = 6): string {
  let body = "";
  for (let i = 0; i < length; i++) {
    body += ALIAS_ALPHABET[Math.floor(Math.random() * ALIAS_ALPHABET.length)];
  }
  return `###${body}`;
}
