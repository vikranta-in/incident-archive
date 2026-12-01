import './globals.css';
import Link from 'next/link';

export const metadata = { title: 'Incident Archive', description: 'Evidence-first archive of documented public controversies' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="orbs"><span /><span /><span /></div>

        <header className="glass sticky top-0 z-50">
          <div className="mx-auto flex max-w-[1500px] items-center gap-4 px-5 py-3">
            <Link href="/" className="flex shrink-0 items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 shadow-lg shadow-violet-500/30">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z" /></svg>
              </span>
              <span className="hidden text-lg font-bold tracking-tight sm:block">Incident Archive</span>
            </Link>

            <form action="/" className="mx-auto flex w-full max-w-xl overflow-hidden rounded-full border border-white/10 bg-white/5 transition focus-within:border-violet-500/60 focus-within:shadow-[0_0_0_3px_rgba(139,92,246,.2)]">
              <input name="q" placeholder="Search name, movie or title" className="w-full bg-transparent px-5 py-2.5 text-sm outline-none placeholder:text-zinc-500" />
              <button className="border-l border-white/10 bg-white/5 px-5 transition hover:bg-white/10" aria-label="Search">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
              </button>
            </form>
            <span className="hidden w-[150px] shrink-0 md:block" />
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-5 py-8">{children}</main>

        <footer className="mx-auto max-w-[1500px] border-t border-white/5 px-5 py-8 text-xs leading-relaxed text-zinc-500">
          Entries summarise publicly available sources and do not represent findings of fact or law. Claims are allegations unless stated.
          To request a correction or add a response, contact the editors (add your email here).
        </footer>
      </body>
    </html>
  );
}
