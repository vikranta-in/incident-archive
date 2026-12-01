'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import ThemeToggle from './ThemeToggle';
import { CONTACT_EMAIL } from '@/lib/constants';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className={`navpill mx-auto flex max-w-[1240px] items-center justify-between rounded-full px-6 ${scrolled ? 'scrolled py-2.5' : 'py-3.5'}`}>
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold tracking-tight">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f4f1ea]" />
          Incident Archive
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          <Link href="/#archive" className="navlink">Archive</Link>
          <Link href="/#why" className="navlink">Why it exists</Link>
          <Link href="/#method" className="navlink">How we verify</Link>
          <Link href="/#questions" className="navlink">Questions</Link>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href={`mailto:${CONTACT_EMAIL}?subject=Source%20submission`} className="btn-solid">
            Submit a source
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
      </nav>
    </header>
  );
}
