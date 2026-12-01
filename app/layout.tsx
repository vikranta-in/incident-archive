import './globals.css';
import Link from 'next/link';

export const metadata = { title: 'Incident Archive', description: 'Sourced archive of documented controversies' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-stone-50 text-stone-900 antialiased">
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-5xl items-center justify-between p-4">
            <Link href="/" className="text-lg font-semibold">Incident Archive</Link>
            <span className="text-xs text-stone-500">Every entry is sourced. Claims are allegations unless stated.</span>
          </div>
        </header>
        <main className="mx-auto max-w-5xl p-4">{children}</main>
        <footer className="mx-auto max-w-5xl p-4 text-xs text-stone-500">
          Entries summarise publicly available sources and do not represent findings of fact or law.
          To request a correction or add a response, contact the editors (add your email here).
        </footer>
      </body>
    </html>
  );
}
