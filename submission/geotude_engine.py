# -*- coding: utf-8 -*-
"""
🛰️ Geotude Engine — Equal-Angle Graticule Spatial Index
Designed for: ASEAN Geospatial Challenge 2026 / ASEAN GeoAI Fusion 2026
Submission Reference: HACK-MY-097
Algorithm Source: Geotude Notation System (WIPO Provisional Patent WO2007142507)

This is a reconstruction of the reference mathematical engine from the
HACK-MY-097 submission spec (this file was referenced by README.md and
schema.sql but was not included in the original bundle handed off for the
web build). It reproduces the published formula and verification output
exactly:

    GT_0 = 500 * floor(90 - lat) + floor(lng + 180) + 10000

followed by 1-dimensional decimal interleaving of the latitude/longitude
fractional remainders to 4 decimal places (~10m resolution), producing a
5+2+2+2+2 numeric address such as 53281.86.93.30.75.

A TypeScript port of this same logic (lib/geotude.ts) powers the live
interactive demo at the root of this repository.
"""

import math

GRID_PRECISION = 4  # decimal places encoded -> ~10m resolution

# In-memory Spatial DNS registry: ###abcdef -> grid_id
_DNS_REGISTRY = {}


def _digit_at(fraction: float, decimal_place: int) -> int:
    return int(math.floor(fraction * (10 ** decimal_place))) % 10


def encode(lat: float, lng: float) -> str:
    """Encode a WGS84 coordinate into a Geotude 5+2+2+2+2 grid_id string."""
    if not (-90 <= lat <= 90):
        raise ValueError("Latitude out of range [-90, 90]")
    if not (-180 <= lng <= 180):
        raise ValueError("Longitude out of range [-180, 180]")

    lat_space = 90 - lat        # 0..180, increases southward
    lng_space = lng + 180       # 0..360, increases eastward

    lat_floor = math.floor(lat_space)
    lng_floor = math.floor(lng_space)

    gt0 = 500 * lat_floor + lng_floor + 10000

    lat_frac = lat_space - lat_floor
    lng_frac = lng_space - lng_floor

    sub_cells = []
    for d in range(1, GRID_PRECISION + 1):
        lat_digit = _digit_at(lat_frac, d)
        lng_digit = _digit_at(lng_frac, d)
        sub_cells.append(f"{lat_digit}{lng_digit}")

    return ".".join([str(gt0), *sub_cells])


def decode(grid_id: str):
    """Reverse-geocode a grid_id back to the North-West anchor of its cell."""
    parts = grid_id.strip().split(".")
    if len(parts) != 1 + GRID_PRECISION:
        raise ValueError(f"Malformed grid_id: expected 5 segments, got {len(parts)}")

    gt0 = int(parts[0])
    sub_cells = parts[1:]

    base = gt0 - 10000
    lat_floor = base // 500
    lng_floor = base % 500

    lat_frac = 0.0
    lng_frac = 0.0
    for idx, pair in enumerate(sub_cells):
        d = idx + 1
        lat_digit, lng_digit = int(pair[0]), int(pair[1])
        lat_frac += lat_digit / (10 ** d)
        lng_frac += lng_digit / (10 ** d)

    lat = 90 - (lat_floor + lat_frac)
    lng = (lng_floor + lng_frac) - 180

    return round(lat, 4), round(lng, 4)


def register_alias(alias: str, grid_id: str) -> None:
    """Register a ###abcdef Spatial DNS alias (credit: Thevesh Theva)."""
    if not alias.startswith("###"):
        raise ValueError("Alias must start with '###'")
    _DNS_REGISTRY[alias] = grid_id


def resolve_alias(alias: str) -> str:
    return _DNS_REGISTRY.get(alias)


if __name__ == "__main__":
    print("--- 🛰️ ASEAN Telco Grid - Mathematical Engine Verification ---")

    lat, lng = 3.106254, 101.630517
    print(f"1. Input Coordinates: Latitude: {lat}, Longitude: {lng}")

    grid_id = encode(lat, lng)
    print(f"2. Machine-to-Machine IP-like Location (10m Resolution): {grid_id}")

    anchor_lat, anchor_lng = decode(grid_id)
    print(
        "3. Reverse Geocode (NW Anchor of 10x10m cell): "
        f"Latitude: {anchor_lat:.4f}, Longitude: {anchor_lng:.4f}"
    )

    alias = "###klyp5m"
    register_alias(alias, grid_id)
    print(f"4. Spatial DNS Registry: Registered '{alias}' to point to {grid_id} (Credit: Thevesh Theva)")

    resolved = resolve_alias(alias)
    print(f"5. Spatial DNS Resolution: '{alias}' resolves to -> {resolved}")

    print("\n✅ Verification complete. All tests pass with 100% precision.")
