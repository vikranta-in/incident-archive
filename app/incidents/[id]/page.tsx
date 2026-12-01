import { notFound } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { INCIDENT_TYPES, label } from '@/lib/constants';
import { parseYouTube } from '@/lib/youtube';
import { avatarStyle, buildMedia, initials } from '@/lib/media';
import StatusBadge from '@/components/StatusBadge';
import SourceBlock from '@/components/SourceBlock';
import RelatedCard from '@/components/RelatedCard';
import Reveal from '@/components/Reveal';

export const dynamic = 'force-dynamic';

export default async function IncidentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: i } = await supabase.from('incident_search').select('*').eq('id', id).maybeSingle();
  if (!i) notFound();

  const { data: sources } = await supabase.from('sources').select('*').eq('incident_id', id).order('created_at');

  const mainVideo = sources?.find((s) => s.kind === 'youtube' && parseYouTube(s.url));
  const yt = mainVideo ? parseYouTube(mainVideo.url) : null;
  const start = mainVideo ? (mainVideo.timestamp_seconds ?? yt?.start ?? 0) : 0;
  const mainImage = !yt ? sources?.find((s) => s.kind === 'image') : null;

  const { data: more } = await supabase.from('incident_search').select('*').neq('id', id)
    .order('incident_date', { ascending: false, nullsFirst: false }).limit(30);
  const related = [
    ...(more ?? []).filter((x) => x.figure_name === i.figure_name),
    ...(more ?? []).filter((x) => x.figure_name !== i.figure_name),
  ].slice(0, 8);
  const { data: rsrc } = related.length
    ? await supabase.from('sources').select('incident_id,kind,url,timestamp_seconds').in('incident_id', related.map((r) => r.id))
    : { data: [] as any[] };
  const rmedia = buildMedia(rsrc);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_400px]">
      <article className="min-w-0 space-y-6">
        <Link href="/" className="fade-up inline-flex items-center gap-1 text-sm text-zinc-400 transition hover:text-white">← Back to archive</Link>

        <div className="fade-up overflow-hidden rounded-2xl bg-black shadow-2xl shadow-violet-500/10 ring-1 ring-white/10" style={{ '--i': 1 } as React.CSSProperties}>
          {yt ? (
            <div className="aspect-video">
              <iframe className="h-full w-full" allowFullScreen title={i.title}
                src={`https://www.youtube-nocookie.com/embed/${yt.id}?start=${start}&rel=0`} />
            </div>
          ) : mainImage ? (
            <a href={mainImage.url} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={mainImage.url} alt={i.title} className="max-h-[600px] w-full object-contain" />
            </a>
          ) : (
            <div className="flex aspect-video items-center justify-center text-zinc-600">No video or image for this entry</div>
          )}
        </div>

        <header className="fade-up space-y-4" style={{ '--i': 2 } as React.CSSProperties}>
          <h1 className="text-2xl font-bold leading-tight sm:text-3xl">{i.title}</h1>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold" style={avatarStyle(i.figure_name)}>
              {initials(i.figure_name)}
            </div>
            <div>
              <p className="font-semibold">{i.figure_name}</p>
              <p className="text-xs capitalize text-zinc-500">{i.profession}</p>
            </div>
            <div className="ml-auto"><StatusBadge status={i.status} /></div>
          </div>
        </header>

        <Reveal>
          <section className="panel space-y-3 p-5">
            <p className="text-sm font-medium text-zinc-300">
              {label(INCIDENT_TYPES, i.incident_type)}
              {i.incident_date ? ` · ${i.incident_date}` : ''}
              {i.project_title ? ` · ${i.project_title}${i.release_year ? ` (${i.release_year})` : ''}` : ''}
            </p>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">What is alleged</h2>
            <p className="whitespace-pre-line leading-relaxed text-zinc-200">{i.summary}</p>
          </section>
        </Reveal>

        {(i.status_notes || i.response_summary || i.censor_action) && (
          <Reveal>
            <section className="panel space-y-4 p-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Response &amp; outcome</h2>
              {i.status_notes && <p className="text-sm text-zinc-300">{i.status_notes}</p>}
              {i.response_summary && (
                <div className="rounded-xl border-l-2 border-emerald-400/60 bg-emerald-400/5 p-3 text-sm">
                  <b className="text-emerald-300">Public response / clarification</b>
                  <p className="mt-1 text-zinc-300">{i.response_summary}</p>
                </div>
              )}
              {i.censor_action && (
                <div className="rounded-xl border-l-2 border-sky-400/60 bg-sky-400/5 p-3 text-sm">
                  <b className="text-sky-300">Censor board / regulatory action</b>
                  <p className="mt-1 text-zinc-300">{i.censor_action}</p>
                </div>
              )}
            </section>
          </Reveal>
        )}

        <Reveal>
          <section>
            <h2 className="mb-3 text-lg font-semibold">Primary sources <span className="text-zinc-500">({sources?.length ?? 0})</span></h2>
            <ul className="space-y-3">
              {sources?.map((s, n) => <SourceBlock key={s.id} s={s} n={n + 1} embed={s.id !== mainVideo?.id} />)}
            </ul>
          </section>
        </Reveal>
      </article>

      <aside className="space-y-3">
        <h2 className="fade-up text-sm font-semibold uppercase tracking-wider text-zinc-500" style={{ '--i': 3 } as React.CSSProperties}>More entries</h2>
        {related.map((r, k) => (
          <div key={r.id} className="fade-up" style={{ '--i': k + 4 } as React.CSSProperties}>
            <RelatedCard i={r} media={rmedia.get(r.id) ?? { start: 0 }} />
          </div>
        ))}
        {related.length === 0 && <p className="text-sm text-zinc-600">No other entries yet.</p>}
      </aside>
    </div>
  );
}
