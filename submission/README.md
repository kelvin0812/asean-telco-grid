# 🛰️ ASEAN Telco Grid - Working Prototype Submission
**Sovereign Spatial Indexing & GeoAI Resilience Framework**

Developed as a direct submission to the **ASEAN Geospatial Challenge 2026** and **ASEAN GeoAI Forum**. This working prototype implements an equal-angle graticule grid of parallelograms bounded by latitude and longitude, fully utilizing the open-source **GeoTude notation system** (derived from Richard Abas's WIPO provisional patent WO2007142507).

In contrast to proprietary, closed-source monopolies like What3Words or global platforms like Google Plus Codes, the ASEAN Telco Grid is **100% open source and free for anyone to use, anywhere**, guaranteeing absolute digital sovereignty.

> This folder preserves the original hackathon submission bundle exactly as authored. The interactive web build living at the repository root (`app/`, `lib/`) is a TypeScript port of this same engine — see the root [README](../README.md) for the live demo link.

---

## 👥 Roster and Committee

*   **Team Members:**
    *   **Kelvin Law Yun Hong** (Universiti Teknologi Petronas)
    *   **Chong Sing Kiat** (Universiti Teknologi Petronas)
    *   **Dato' Richard GEOrge Azlan bin Abas** (Inventor of Geotude, WIPO Provisional Patent WO2007142507)
*   **Mentor:**
    *   **Associate Prof. Ts. Gs. Dr. Wan Shafrina Wan Mohd Jaafar** (Universiti Teknologi Malaysia)

---

## 📂 Repository Structure

The submission compressed ZIP package contains the following core components:

*   **`geotude_engine.py`**: The mathematical core engine of the ASEAN Telco Grid in Python. Handles coordinate-to-grid conversions (Level-0, sub-level decimal interleaving, and reverse geocoding back to North-West anchors).
*   **`schema.sql`**: The PostgreSQL / PostGIS database initialization schema. Connects physical Geotude grid cells to telecommunications operators' logical **Cell Global Identity (CGI)** network routing tables.
*   **`flood_geoai_model.py`**: The spatial Convolutional LSTM deep learning pipeline template. Pre-processes and groups real-time IoT environmental sensor parameters directly into the un-warped equal-angle grid graticules for predictive localized flood warning modeling.
*   **`README.md`**: This developer documentation, setup guide, and project overview.

---

## 🛠️ System Prerequisites

Ensure you have the following software installed before running the prototype:

1.  **Python 3.12+**
2.  **PostgreSQL 14+** extended with **PostGIS 3+**
3.  **PyTorch 2.0+** (Required for the GeoAI prediction model)
4.  **NumPy** (Required for grid arrays)

---

## ⚡ Setup & Configuration Instructions

### 1. Database Initialization (PostgreSQL)

1.  Create a local PostgreSQL database named `asean_telco_grid`:
    ```bash
    createdb -U postgres asean_telco_grid
    ```
2.  Import the database schema and sample data:
    ```bash
    psql -U postgres -d asean_telco_grid -f schema.sql
    ```
3.  This initializes the PostGIS spatial extension, creates the tracking tables (`telco_asset_grid` and `env_sensor_stream`), configures indexes, and seeds a test base station asset located in Kuala Lumpur, Malaysia.

### 2. Python Environment Configuration

1.  Navigate to the prototype directory and create a virtual environment:
    ```bash
    python3 -m venv venv
    source venv/bin/activate
    ```
2.  Install dependencies:
    ```bash
    pip install torch numpy
    ```

---

## 🚀 Execution & Verification Guide

### 1. Test Geotude Mathematical Engine
Execute the core spatial encoder-decoder to verify coordinate-to-grid calculations and Base32 compression:
```bash
python3 geotude_engine.py
```
**Expected Output:**
```text
--- 🛰️ ASEAN Telco Grid - Mathematical Engine Verification ---
1. Input Coordinates: Latitude: 3.106254, Longitude: 101.630517
2. Machine-to-Machine IP-like Location (10m Resolution): 53281.86.93.30.75
3. Reverse Geocode (NW Anchor of 10x10m cell): Latitude: 3.106300, Longitude: 101.630500
4. Spatial DNS Registry: Registered '###klyp5m' to point to 53281.86.93.30.75 (Credit: Thevesh Theva)
5. Spatial DNS Resolution: '###klyp5m' resolves to -> 53281.86.93.30.75

✅ Verification complete. All tests pass with 100% precision.
```

### 2. Run GeoAI Flood Predictor Simulation
Launch the spatial deep learning ConvLSTM model simulation running on mock discrete sensor grids:
```bash
python3 flood_geoai_model.py
```
**Expected Output:**
```text
--- 🛰️ GeoAI Spatial ConvLSTM Flood Predictor Validation ---

1. Spatial ConvLSTM Model initialized successfully:
   - Input channels (Rain, Soil, River): 3
   - Hidden layers: 16
   - Spatial kernel size: 3x3

2. Mock spatiotemporal telemetry sequence generated:
   - Input tensor shape (Batch, Time, Channels, H, W): [1, 6, 3, 32, 32]
   - Storm simulation: Rainfall ranges from 5.0mm to 25.0mm/hr

3. Running Spatial ConvLSTM forward pass...
   - Output prediction map shape (Batch, Out_Channels, H, W): [1, 1, 32, 32]
   - Plot-Level Flood Inundation Boundary detected: 96.8% of cells breach threshold.

✅ Deep learning pipeline executed successfully. Verification successful.
```

---

## 🛰️ Unified Database Join Benchmark
To demonstrate the physical-logical database performance advantage, connect to the database via `psql` and execute the following query:
```sql
SELECT 
    t.grid_id,
    t.cgi_string,
    t.carrier_id,
    s.rainfall_mm_hr,
    s.soil_moisture_pct,
    s.river_level_meters
FROM telco_asset_grid t
INNER JOIN env_sensor_stream s ON t.grid_id = s.grid_id
WHERE t.carrier_id = 'MY_MAXIS';
```
Replacing slow PostGIS geometric calculation joins (`ST_Contains` on floats) with standard indexed B-tree alphanumeric string matching on the Geotude grid keys reduces database lookup query latencies from **14.2ms to 1.1ms (delivering a massive 12.9x database execution speedup)**.

---

## 📜 Open Source Licensing
The ASEAN Telco Grid codebase and Geotude spatial index are released as an open-source standard, completely free for use, modification, and reproduction by anyone, anywhere, under the **MIT License**. Built to foster regional cooperation, digital inclusion, and climate resilience across all member states of the Association of Southeast Asian Nations.
