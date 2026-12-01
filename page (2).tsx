import { notFound } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { INCIDENT_TYPES, STATUSES, label } from '@/lib/constants';
import SourceBlock from '@/components/SourceBlock';

export const dynamic = 'force-dynamic';

export default async function IncidentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: i } = await supabase.from('incident_search').select('*').eq('id', id).maybeSingle();
  if (!i) notFound();
  const { data: sources } = await supabase.from('sources').select('*').eq('incident_id', id).order('created_at');

  return (
    <article className="space-y-6">
      <Link href="/" className="text-sm text-blue-700">← Back to archive</Link>
      <header>
        <p className="text-sm text-stone-500">
          {label(INCIDENT_TYPES, i.incident_type)} · {i.incident_date ?? 'Date unknown'}
        </p>
        <h1 className="text-2xl font-bold">{i.title}</h1>
        <p className="text-stone-700">
          {i.figure_name} ({i.profession})
          {i.project_title && <> — {i.project_title}{i.release_year ? ` (${i.release_year})` : ''}</>}
        </p>
      </header>

      <section>
        <h2 className="font-semibold">What is alleged</h2>
        <p className="whitespace-pre-line">{i.summary}</p>
      </section>

      <section className="rounded-lg border bg-white p-4">
        <h2 className="font-semibold">Status: {label(STATUSES, i.status)}</h2>
        {i.status_notes && <p className="mt-1 text-sm">{i.status_notes}</p>}
        {i.response_summary && (
          <p className="mt-2 text-sm"><b>Public response / clarification:</b> {i.response_summary}</p>
        )}
        {i.censor_action && (
          <p className="mt-2 text-sm"><b>Censor board / regulatory action:</b> {i.censor_action}</p>
        )}
      </section>

      <section>
        <h2 className="mb-2 font-semibold">Primary sources ({sources?.length ?? 0})</h2>
        <ul className="space-y-4">{sources?.map((s) => <SourceBlock key={s.id} s={s} />)}</ul>
      </section>
    </article>
  );
}
