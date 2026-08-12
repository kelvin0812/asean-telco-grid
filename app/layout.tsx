import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ASEAN Telco Grid — Sovereign GeoAI Spatial Index",
  description:
    "An open-source, equal-angle spatial indexing standard fusing telecom CGI networks with GeoAI flood resilience. ASEAN GeoAI Fusion 2026 · HACK-MY-097.",
  metadataBase: new URL("https://asean-telco-grid.vercel.app"),
  openGraph: {
    title: "ASEAN Telco Grid — Sovereign GeoAI Spatial Index",
    description:
      "Open-source Geotude spatial indexing + ConvLSTM flood resilience for ASEAN. HACK-MY-097.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
