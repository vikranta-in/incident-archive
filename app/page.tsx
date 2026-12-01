import { supabase } from '@/lib/supabase';
import { buildMedia } from '@/lib/media';
import VideoCard from '@/components/VideoCard';
import Filters from '@/components/Filters';

export const dynamic = 'force-dynamic';

type SP = { q?: string; type?: string; profession?: string; status?: string; debug?: string };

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
  if (error) console.error('incident_search error:', error);

  const ids = (data ?? []).map((d) => d.id);
  const { data: src } = ids.length
    ? await supabase.from('sources').select('incident_id,kind,url,timestamp_seconds').in('incident_id', ids).order('created_at')
    : { data: [] as any[] };
  const media = buildMedia(src);

  return (
    <>
      <section className="fade-up mb-10 mt-4 text-center">
        <p className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          {data ? `${data.length} documented ${data.length === 1 ? 'entry' : 'entries'}` : 'Evidence-first archive'}
        </p>
        <h1 className="gradient-text text-4xl font-extrabold tracking-tight sm:text-6xl">Every claim. Every source.</h1>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-zinc-400">
          A searchable archive of publicly documented statements, scenes and controversies, each backed by at least two primary sources.
        </p>
      </section>

      <Filters q={sp.q} type={sp.type} profession={sp.profession} status={sp.status} />

      {error && (
        <div className="panel mx-auto max-w-lg p-6 text-center">
          <p className="font-semibold text-red-300">Could not load entries.</p>
          {sp.debug && <p className="mt-2 break-words text-xs text-zinc-400">{error.message}</p>}
        </div>
      )}

      {!error && data?.length === 0 && (
        <div className="py-24 text-center text-zinc-500">
          <p className="text-lg">No entries match.</p>
          <p className="mt-1 text-sm">Try a different search or clear the filters.</p>
        </div>
      )}

      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {data?.map((i, idx) => (
          <VideoCard key={i.id} i={i} media={media.get(i.id) ?? { start: 0 }} index={idx} />
        ))}
      </div>
    </>
  );
}
