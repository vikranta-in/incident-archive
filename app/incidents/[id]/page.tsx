import { notFound } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { INCIDENT_TYPES, label } from '@/lib/constants';
import { parseYouTube } from '@/lib/youtube';
import { buildMedia, initials } from '@/lib/media';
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
    <div className="mx-auto grid max-w-[1500px] gap-10 px-5 pb-24 pt-32 lg:grid-cols-[minmax(0,1fr)_400px]">
      <article className="min-w-0 space-y-7">
        <Link href="/#archive" className="fade-up inline-flex text-sm text-muted transition hover:text-fg">← Back to archive</Link>

        <div className="fade-up overflow-hidden rounded-3xl border border-line bg-black" style={{ '--i': 1 } as React.CSSProperties}>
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
            <div className="flex aspect-video items-center justify-center text-muted">No video or image for this entry</div>
          )}
        </div>

        <header className="fade-up space-y-5" style={{ '--i': 2 } as React.CSSProperties}>
          <h1 className="text-3xl font-medium leading-[1.05] tracking-tight sm:text-5xl">{i.title}</h1>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-fg text-sm font-semibold text-bg">{initials(i.figure_name)}</div>
            <div>
              <p className="font-semibold">{i.figure_name}</p>
              <p className="text-xs capitalize text-muted">{i.profession}</p>
            </div>
            <div className="ml-auto"><StatusBadge status={i.status} /></div>
          </div>
        </header>

        <Reveal>
          <section className="panel space-y-3 p-6">
            <p className="text-sm font-medium text-muted">
              {label(INCIDENT_TYPES, i.incident_type)}
              {i.incident_date ? ` · ${i.incident_date}` : ''}
              {i.project_title ? ` · ${i.project_title}${i.release_year ? ` (${i.release_year})` : ''}` : ''}
            </p>
            <h2 className="eyebrow">What is alleged</h2>
            <p className="whitespace-pre-line text-[17px] leading-relaxed">{i.summary}</p>
          </section>
        </Reveal>

        {(i.status_notes || i.response_summary || i.censor_action) && (
          <Reveal>
            <section className="panel space-y-4 p-6">
              <h2 className="eyebrow">Response &amp; outcome</h2>
              {i.status_notes && <p className="text-sm text-muted">{i.status_notes}</p>}
              {i.response_summary && (
                <div className="rounded-xl border-l-2 border-fg/50 bg-fg/5 p-4 text-sm">
                  <b>Public response / clarification</b>
                  <p className="mt-1 text-muted">{i.response_summary}</p>
                </div>
              )}
              {i.censor_action && (
                <div className="rounded-xl border-l-2 border-fg/50 bg-fg/5 p-4 text-sm">
                  <b>Censor board / regulatory action</b>
                  <p className="mt-1 text-muted">{i.censor_action}</p>
                </div>
              )}
            </section>
          </Reveal>
        )}

        <Reveal>
          <section>
            <h2 className="mb-4 text-2xl font-medium tracking-tight">Primary sources <span className="text-muted">({sources?.length ?? 0})</span></h2>
            <ul className="space-y-3">
              {sources?.map((s, n) => <SourceBlock key={s.id} s={s} n={n + 1} embed={s.id !== mainVideo?.id} />)}
            </ul>
          </section>
        </Reveal>
      </article>

      <aside className="space-y-3">
        <h2 className="eyebrow fade-up mb-4" style={{ '--i': 3 } as React.CSSProperties}>More entries</h2>
        {related.map((r, k) => (
          <div key={r.id} className="fade-up" style={{ '--i': k + 4 } as React.CSSProperties}>
            <RelatedCard i={r} media={rmedia.get(r.id) ?? { start: 0 }} />
          </div>
        ))}
        {related.length === 0 && <p className="text-sm text-muted">No other entries yet.</p>}
      </aside>
    </div>
  );
}
