import { supabase } from '@/lib/supabase';
import { PROFESSIONS, INCIDENT_TYPES, STATUSES } from '@/lib/constants';
import IncidentCard from '@/components/IncidentCard';

export const dynamic = 'force-dynamic';

type SP = { q?: string; type?: string; profession?: string; status?: string };

export default async function Home({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  let query = supabase.from('incident_search').select('*')
    .order('incident_date', { ascending: false, nullsFirst: false }).limit(60);

  const q = sp.q?.replace(/[,()%*\\]/g, ' ').trim();
  if (q) query = query.or(`figure_name.ilike.%${q}%,project_title.ilike.%${q}%,title.ilike.%${q}%`);
  if (sp.type) query = query.eq('incident_type', sp.type);
  if (sp.profession) query = query.eq('profession', sp.profession);
  if (sp.status) query = query.eq('status', sp.status);

  const { data, error } = await query;
  const sel = 'rounded border bg-white p-2 text-sm';

  return (
    <>
      <form className="mb-6 grid gap-2 md:grid-cols-5">
        <input name="q" defaultValue={sp.q} placeholder="Search name, movie or title…" className={`${sel} md:col-span-2`} />
        <select name="type" defaultValue={sp.type ?? ''} className={sel}>
          <option value="">All incident types</option>
          {INCIDENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <select name="profession" defaultValue={sp.profession ?? ''} className={sel}>
          <option value="">All professions</option>
          {PROFESSIONS.map((p) => <option key={p} value={p} className="capitalize">{p}</option>)}
        </select>
        <select name="status" defaultValue={sp.status ?? ''} className={sel}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <button className="rounded bg-stone-900 p-2 text-sm text-white md:col-span-5 md:w-32">Search</button>
      </form>

      {error && <p className="text-red-600">Could not load entries.</p>}
      {data?.length === 0 && <p className="text-stone-500">No entries match.</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {data?.map((i) => <IncidentCard key={i.id} i={i} />)}
      </div>
    </>
  );
}
