'use client';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { INCIDENT_TYPES, PROFESSIONS, STATUSES } from '@/lib/constants';

type Props = { q?: string; type?: string; profession?: string; status?: string };

export default function Filters({ q, type, profession, status }: Props) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [text, setText] = useState(q ?? '');

  const go = (patch: Record<string, string>) => {
    const next: Record<string, string | undefined> = { q, type, profession, status, ...patch };
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(next)) if (v) p.set(k, v);
    const qs = p.toString();
    start(() => router.push(qs ? `/?${qs}#archive` : '/#archive', { scroll: false }));
  };

  return (
    <div className="mb-10 space-y-4">
      {pending && <div className="progress" />}
      <form onSubmit={(e) => { e.preventDefault(); go({ q: text.trim() }); }} className="relative max-w-xl">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Search a name, movie or title"
          className="field !rounded-full !py-3 !pl-5 !pr-12" />
        <button className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-fg text-bg" aria-label="Search">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        </button>
      </form>
      <div className="flex flex-wrap items-center gap-3">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          <button className={`chip ${!type ? 'chip-active' : ''}`} onClick={() => go({ type: '' })}>All</button>
          {INCIDENT_TYPES.map((t) => (
            <button key={t.value} className={`chip ${type === t.value ? 'chip-active' : ''}`} onClick={() => go({ type: t.value })}>{t.label}</button>
          ))}
        </div>
        <div className="ml-auto flex gap-2">
          <select className="field !w-auto !rounded-full" value={profession ?? ''} onChange={(e) => go({ profession: e.target.value })}>
            <option value="">Any profession</option>
            {PROFESSIONS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          <select className="field !w-auto !rounded-full" value={status ?? ''} onChange={(e) => go({ status: e.target.value })}>
            <option value="">Any status</option>
            {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
}
