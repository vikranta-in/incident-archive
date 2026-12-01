'use client';
import { useState } from 'react';

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {items.map((it, k) => (
        <div key={it.q} className={`acc-item border-b border-line ${open === k ? 'open' : ''}`}>
          <button
            aria-expanded={open === k}
            onClick={() => setOpen(open === k ? null : k)}
            className="flex w-full items-center justify-between gap-6 py-6 text-left text-lg"
          >
            {it.q}
            <svg className="chev shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m6 9 6 6 6-6" /></svg>
          </button>
          <div className="acc-body"><div><p className="pb-6 pr-10 leading-relaxed text-muted">{it.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
