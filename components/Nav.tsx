import Link from "next/link";

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 font-mono text-sm tracking-wide text-white">
          <span className="text-accent">◆</span>
          ASEAN&nbsp;TELCO&nbsp;GRID
        </Link>
        <nav className="flex items-center gap-6 text-sm text-white/70">
          <Link href="/#solution" className="hidden hover:text-accent sm:inline">
            Solution
          </Link>
          <Link href="/#architecture" className="hidden hover:text-accent sm:inline">
            Architecture
          </Link>
          <Link href="/demo" className="rounded-full border border-accent/40 px-4 py-1.5 text-accent transition hover:bg-accent/10">
            Launch Demo →
          </Link>
        </nav>
      </div>
    </header>
  );
}
