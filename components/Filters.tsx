'use client';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { INCIDENT_TYPES, PROFESSIONS, STATUSES } from '@/lib/constants';

type Props = { q?: string; type?: string; profession?: string; status?: string };

export default function Filters({ q, type, profession, status }: Props) {
  const router = useRouter();
  const [pending, start] = useTransition();

  const go = (patch: Record<string, string>) => {
    const next: Record<string, string | undefined> = { q, type, profession, status, ...patch };
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(next)) if (v) p.set(k, v);
    const qs = p.toString();
    start(() => router.push(qs ? `/?${qs}` : '/'));
  };

  return (
    <div className="mb-8 flex flex-wrap items-center gap-3">
      {pending && <div className="progress" />}
      <div className="no-scrollbar flex gap-2 overflow-x-auto">
        <button className={`chip ${!type ? 'chip-active' : ''}`} onClick={() => go({ type: '' })}>All</button>
        {INCIDENT_TYPES.map((t) => (
          <button key={t.value} className={`chip ${type === t.value ? 'chip-active' : ''}`} onClick={() => go({ type: t.value })}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="ml-auto flex gap-2">
        <select className="field !w-auto" value={profession ?? ''} onChange={(e) => go({ profession: e.target.value })}>
          <option value="">Any profession</option>
          {PROFESSIONS.map((p) => <option key={p} value={p} className="capitalize">{p}</option>)}
        </select>
        <select className="field !w-auto" value={status ?? ''} onChange={(e) => go({ status: e.target.value })}>
          <option value="">Any status</option>
          {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
      </div>
    </div>
  );
}
