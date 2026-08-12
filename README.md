# 🛰️ ASEAN Telco Grid

**A Sovereign, Open-Source Spatial Indexing & Disaster Resilience Standard**

Submission **HACK-MY-097** to the **ASEAN GeoAI Fusion 2026** challenge. Fuses the open-source **Geotude**
equal-angle graticule coordinate system with telecom Cell Global Identity (CGI) networks and a spatial
ConvLSTM GeoAI model, to give addressless rural communities a machine-readable location and disaster
agencies a plot-level flood early-warning grid — 100% open source, royalty-free, forever.

**Live demo:** deployed via Vercel (see repository description / About section for the URL)

## What's in this repo

| Path | What it is |
|---|---|
| [`app/`](app), [`components/`](components), [`lib/`](lib) | Interactive Next.js portal — a live Geotude encoder, Spatial DNS alias resolver, and flood-risk simulator, all running client-side. |
| [`lib/geotude.ts`](lib/geotude.ts) | TypeScript port of the Geotude math engine (grid encode/decode, DNS aliasing). |
| [`lib/floodSim.ts`](lib/floodSim.ts) | Client-side illustrative simulation of the ConvLSTM inference pipeline. |
| [`submission/`](submission) | The original hackathon submission bundle, preserved as authored: `geotude_engine.py`, `flood_geoai_model.py` (PyTorch ConvLSTM), `schema.sql` (PostgreSQL/PostGIS), the submission canvas PDF, and the original README. |

> **Note on `geotude_engine.py`:** the original submission bundle handed off for this web build referenced
> `geotude_engine.py` in its README and `schema.sql`, but the file itself wasn't included. It has been
> reconstructed in [`submission/geotude_engine.py`](submission/geotude_engine.py) directly from the published
> formula and verification output in the submission PDF, and reproduces that expected output exactly
> (`53281.86.93.30.75` for the Kuala Lumpur reference coordinate). The TypeScript port in `lib/geotude.ts`
> implements the same logic and powers the live demo.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To run the original Python/SQL prototype pieces, see [`submission/README.md`](submission/README.md).

## Roster

- **Kelvin Law Yun Hong** — Universiti Teknologi Petronas
- **Chong Sing Kiat** — Universiti Teknologi Petronas
- **Dato' Richard GEOrge Azlan bin Abas** — Inventor of Geotude (WIPO Provisional Patent WO2007142507)
- **Mentor:** Associate Prof. Ts. Gs. Dr. Wan Shafrina Wan Mohd Jaafar — Universiti Teknologi Malaysia

## License

MIT — see [LICENSE](LICENSE). Open source and free for anyone, anywhere.
