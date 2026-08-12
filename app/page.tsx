import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import BenchmarkBars from "@/components/BenchmarkBars";

const GITHUB_URL = "https://github.com/kelvin0812/asean-telco-grid";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main>
        {/* ---------------------------------------------------------- Hero */}
        <section className="relative overflow-hidden">
          <div className="bg-graticule-fade pointer-events-none absolute inset-0 h-[520px]" />
          <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 sm:pt-24">
            <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs text-white/50">
              <span className="rounded-full border border-accent/30 px-3 py-1 text-accent">HACK-MY-097</span>
              <span className="rounded-full border border-white/10 px-3 py-1">ASEAN GeoAI Fusion 2026</span>
              <span className="rounded-full border border-white/10 px-3 py-1">MIT · Open Source</span>
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
              A sovereign spatial index for a flood-resilient ASEAN.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-white/60">
              The <strong className="text-white">ASEAN Telco Grid</strong> fuses an open-source, equal-angle
              Geotude coordinate system with telecom cell networks and a spatial ConvLSTM GeoAI model —
              giving 100M+ addressless rural citizens a machine-readable location, and disaster agencies a
              plot-level flood early-warning grid. No royalties, no proprietary lock-in, no floating-point math.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/demo"
                className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition hover:brightness-110"
              >
                Launch Interactive Demo →
              </Link>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/40 hover:text-white"
              >
                View Source on GitHub
              </a>
              <a
                href={`${GITHUB_URL}/blob/master/submission/HACK-MY-097_PDGS_v03.pdf`}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-white/50 underline decoration-white/20 underline-offset-4 hover:text-white/80"
              >
                Submission canvas (PDF)
              </a>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
              {[
                ["100M+", "addressless rural ASEAN citizens"],
                ["12.9×", "faster DB joins vs. geometric float ops"],
                ["10×10m", "graticule cell resolution"],
                ["80%", "faster GeoAI inference vs. warped projections"],
              ].map(([stat, label]) => (
                <div key={stat}>
                  <div className="font-mono text-2xl font-semibold text-accent sm:text-3xl">{stat}</div>
                  <div className="mt-1 text-xs text-white/50">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- Problem */}
        <section className="border-t border-white/5 bg-panel/40 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionEyebrow>The Problem</SectionEyebrow>
            <h2 className="mt-2 max-w-2xl text-2xl font-semibold text-white sm:text-3xl">
              Rural ASEAN is addressless, and the alternatives aren&apos;t safe to depend on.
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <ProblemCard
                title="Digital exclusion"
                body="Over 100M rural ASEAN citizens lack formal street addresses, causing severe digital, logistics, and emergency response exclusion."
              />
              <ProblemCard
                title="Proprietary risk"
                body="What3Words loses >£10M annually (insolvency risk), has a 73% typing/spelling error rate, and places homophone pairs within the same 20km emergency circle — misdirecting rescue units by kilometers. Google Plus Codes are a soft dependency on a foreign corporate giant."
              />
              <ProblemCard
                title="M2M edge complexity"
                body="Equal-area grids like Uber H3/S2 require heavy trigonometric projections, making them unsuitable for low-power edge IoT devices and telecom base station microcontrollers."
              />
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ Solution */}
        <section id="solution" className="scroll-mt-20 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionEyebrow>The Solution</SectionEyebrow>
            <h2 className="mt-2 max-w-2xl text-2xl font-semibold text-white sm:text-3xl">
              The Equal-Angle Geotude Engine
            </h2>
            <p className="mt-4 max-w-2xl text-white/60">
              Bounded strictly by integer degrees, the engine converts continuous WGS84 coordinates into
              positive Cartesian space, then subdivides hierarchically via 1-dimensional decimal
              interleaving — entirely offline, with zero database lookups and zero floating-point trigonometry.
            </p>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="card p-6">
                <h3 className="font-mono text-sm text-accent">01 — Level-0 cell formula</h3>
                <pre className="mt-4 overflow-x-auto rounded-lg bg-black/40 p-4 font-mono text-sm text-white/80">
{`GT₀ = 500 × ⌊90 − lat⌋ + ⌊lng + 180⌋ + 10000`}
                </pre>
                <p className="mt-4 text-sm text-white/50">
                  Every point on Earth maps to a unique positive integer identifying its 1°×1° cell —
                  no lookup tables, no map projections.
                </p>
              </div>
              <div className="card p-6">
                <h3 className="font-mono text-sm text-accent">02 — IP-like 5+2+2+2+2 address</h3>
                <div className="mt-4 rounded-lg bg-black/40 p-4 font-mono text-sm">
                  <div className="text-white/50">Kuala Lumpur, Malaysia (3.106254, 101.630517)</div>
                  <div className="mt-2 text-lg text-accent">53281.86.93.30.75</div>
                </div>
                <p className="mt-4 text-sm text-white/50">
                  4 decimals of interleaved precision resolve a precise 10×10m graticule — machines route
                  on the string directly, like an IP address for physical space.
                </p>
              </div>
              <div className="card p-6 lg:col-span-2">
                <h3 className="font-mono text-sm text-accent">03 — Human Spatial DNS</h3>
                <p className="mt-4 text-sm text-white/60">
                  For humans and points of interest, a simple{" "}
                  <code className="rounded bg-black/40 px-1.5 py-0.5 text-accent">###abcdef</code> alias
                  (credited to <strong className="text-white/80">Thevesh Theva</strong>) behaves like a
                  spatial URL — a stateless local registry resolves it back to the numeric grid_id, combining
                  human simplicity with M2M computational performance.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-sm">
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-accent">###klyp5m</span>
                  <span className="text-white/30">resolves to →</span>
                  <span className="rounded-full bg-white/5 px-3 py-1 text-white/70">53281.86.93.30.75</span>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Link href="/demo" className="text-sm font-semibold text-accent hover:underline">
                Try the live encoder with your own coordinates →
              </Link>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------- Architecture */}
        <section id="architecture" className="scroll-mt-20 border-t border-white/5 bg-panel/40 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionEyebrow>Joins &amp; Modeling</SectionEyebrow>
            <h2 className="mt-2 max-w-2xl text-2xl font-semibold text-white sm:text-3xl">
              Physical-logical database joins, and a spatially-correct GeoAI canvas.
            </h2>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <div className="card p-6">
                <h3 className="text-white">Physical-Logical CGI Database Joins</h3>
                <p className="mt-3 text-sm text-white/60">
                  In PostgreSQL/PostGIS, the 13-character Geotude key is a highly-indexed primary key wrapping
                  mobile network Cell Global Identity (CGI) routing strings. Replacing heavy geometric
                  calculations (<code className="text-accent">ST_Contains</code>,{" "}
                  <code className="text-accent">ST_Distance</code>) with B-tree indexed string matching
                  enables sub-millisecond roaming handoffs, completely offline on edge cell towers.
                </p>
                <BenchmarkBars />
              </div>
              <div className="card p-6">
                <h3 className="text-white">GeoAI Deep Learning — Spatial ConvLSTM</h3>
                <p className="mt-3 text-sm text-white/60">
                  Equal-angle graticule blocks give a uniform mathematical canvas, eliminating the polar-area
                  and distance distortion legacy projections introduce near boundary thresholds. A
                  Convolutional LSTM fuses high-velocity rainfall, soil moisture, and river-level IoT streams
                  directly into these cells to capture spatial autocorrelation and temporal flow —
                  predicting localized, plot-level flood inundation boundaries.
                </p>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center font-mono text-xs">
                  <div className="rounded-lg bg-black/30 p-3">
                    <div className="text-lg text-accent">3</div>
                    <div className="mt-1 text-white/40">input channels</div>
                  </div>
                  <div className="rounded-lg bg-black/30 p-3">
                    <div className="text-lg text-accent">6h</div>
                    <div className="mt-1 text-white/40">sequence window</div>
                  </div>
                  <div className="rounded-lg bg-black/30 p-3">
                    <div className="text-lg text-accent">↓80%</div>
                    <div className="mt-1 text-white/40">inference latency</div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <Link href="/demo" className="text-sm font-semibold text-accent hover:underline">
                    Run the flood risk simulator →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------- Impact */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionEyebrow>Expected Impact</SectionEyebrow>
            <h2 className="mt-2 max-w-2xl text-2xl font-semibold text-white sm:text-3xl">
              From spatial index to underwriting, resilience, and digital equity.
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <ProblemCard
                title="Plot-level micro-insurance"
                body="Mapped grid cell risk scores let insurers dynamically price flood risk per property plot, unlocking affordable, cell-level micro-insurance for rural smallholder farmers."
              />
              <ProblemCard
                title="Telecom network resilience"
                body="Early-warning predictive grids let operators preemptively stage emergency cells, deploy backup satellite links, and protect towers before floodwaters arrive."
              />
              <ProblemCard
                title="Global digital equity"
                body="The stateless conversion runs offline on edge devices — 100% royalty-free and public domain, offered as ASEAN's technological gift to developing nations everywhere."
              />
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ Roadmap */}
        <section className="border-t border-white/5 bg-panel/40 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionEyebrow>Strategic Roadmap</SectionEyebrow>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <RoadmapCard
                phase="Phase I"
                title="Open Code Consolidation"
                window="Months 1–3"
                body="Publish coordinate-to-grid libraries as open-source Python, JavaScript, and PostgreSQL packages. Standardize the 5+2+2+2+2 decimal interleaving and ###abcdef DNS registry."
              />
              <RoadmapCard
                phase="Phase II"
                title="Telecom Edge Deployment"
                window="Months 4–6"
                body="Partner with regional MNOs to embed the stateless Geotude encoder directly within edge-computing cell base stations to wrap logical CGIs."
              />
              <RoadmapCard
                phase="Phase III"
                title="GeoAI Resilience Portal"
                window="Months 7–12"
                body="Integrate real-time IoT telemetry and OpenCelliD tower registries. Launch interactive flood dashboards and plot-level micro-insurance underwriting."
              />
            </div>
          </div>
        </section>

        {/* --------------------------------------------------------- Team */}
        <section className="py-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionEyebrow>Roster &amp; Committee</SectionEyebrow>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <TeamCard name="Kelvin Law Yun Hong" role="Team Member" org="Universiti Teknologi Petronas" />
              <TeamCard name="Chong Sing Kiat" role="Team Member" org="Universiti Teknologi Petronas" />
              <TeamCard
                name="Dato' Richard GEOrge Azlan bin Abas"
                role="Inventor, Geotude"
                org="WIPO Provisional Patent WO2007142507"
              />
              <TeamCard
                name="Assoc. Prof. Ts. Gs. Dr. Wan Shafrina Wan Mohd Jaafar"
                role="Mentor"
                org="Universiti Teknologi Malaysia"
              />
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- CTA */}
        <section className="border-t border-white/5 py-20">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Explore the engine. Run the flood model. See the numbers.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/60">
              The full interactive portal encodes your coordinates, resolves Spatial DNS aliases, and
              simulates a 6-hour storm through the ConvLSTM inference pipeline — live, in your browser.
            </p>
            <Link
              href="/demo"
              className="mt-8 inline-block rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-ink transition hover:brightness-110"
            >
              Launch Interactive Demo →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-mono text-xs uppercase tracking-[0.2em] text-accent/80">{children}</div>
  );
}

function ProblemCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="card p-6">
      <h3 className="font-medium text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/55">{body}</p>
    </div>
  );
}

function RoadmapCard({
  phase,
  title,
  window,
  body,
}: {
  phase: string;
  title: string;
  window: string;
  body: string;
}) {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between font-mono text-xs text-accent/80">
        <span>{phase}</span>
        <span className="text-white/30">{window}</span>
      </div>
      <h3 className="mt-3 text-white">{title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-white/55">{body}</p>
    </div>
  );
}

function TeamCard({ name, role, org }: { name: string; role: string; org: string }) {
  return (
    <div className="card p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 font-mono text-accent">
        {name.charAt(0)}
      </div>
      <h3 className="mt-4 text-sm font-medium text-white">{name}</h3>
      <p className="mt-1 text-xs text-accent/80">{role}</p>
      <p className="mt-1 text-xs text-white/40">{org}</p>
    </div>
  );
}
