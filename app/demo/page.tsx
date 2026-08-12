"use client";

import { useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import GeotudeEncoderPanel from "@/components/GeotudeEncoderPanel";
import SpatialDnsPanel from "@/components/SpatialDnsPanel";
import FloodSimPanel from "@/components/FloodSimPanel";

export default function DemoPage() {
  const [activeGridId, setActiveGridId] = useState("53281.86.93.30.75");

  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-6 py-14">
        <Link href="/" className="text-sm text-white/40 hover:text-white/70">
          ← Back to overview
        </Link>
        <h1 className="mt-4 text-3xl font-semibold text-white sm:text-4xl">Interactive GeoAI Portal</h1>
        <p className="mt-3 max-w-2xl text-white/55">
          A live, client-side implementation of the Geotude engine, Spatial DNS registry, and flood-risk
          inference pipeline described in the HACK-MY-097 submission. Everything below runs entirely in your
          browser — no backend required.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <GeotudeEncoderPanel onResult={(gridId) => setActiveGridId(gridId)} />
          <SpatialDnsPanel activeGridId={activeGridId} />
        </div>

        <div className="mt-6">
          <FloodSimPanel />
        </div>
      </main>
      <Footer />
    </>
  );
}
