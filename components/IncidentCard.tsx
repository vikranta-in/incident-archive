import Link from 'next/link';
import { INCIDENT_TYPES, STATUSES, label } from '@/lib/constants';

const badge: Record<string, string> = {
  apologized: 'bg-green-100 text-green-800',
  scene_removed_edited: 'bg-blue-100 text-blue-800',
  unaddressed: 'bg-stone-200 text-stone-800',
  disputed: 'bg-amber-100 text-amber-800',
};

export default function IncidentCard({ i }: { i: any }) {
  return (
    <Link href={`/incidents/${i.id}`} className="block rounded-lg border bg-white p-4 shadow-sm hover:shadow">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded bg-stone-100 px-2 py-0.5">{label(INCIDENT_TYPES, i.incident_type)}</span>
        <span className={`rounded px-2 py-0.5 ${badge[i.status]}`}>{label(STATUSES, i.status)}</span>
        <span className="text-stone-500">{i.source_count} sources</span>
      </div>
      <h2 className="mt-2 font-semibold">{i.title}</h2>
      <p className="text-sm text-stone-600">
        {i.figure_name} · <span className="capitalize">{i.profession}</span>
        {i.project_title && <> · {i.project_title}{i.release_year ? ` (${i.release_year})` : ''}</>}
      </p>
      <p className="mt-2 line-clamp-2 text-sm">{i.summary}</p>
    </Link>
  );
}
