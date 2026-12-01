import { supabase } from '@/lib/supabase';
import { buildMedia } from '@/lib/media';
import { CONTACT_EMAIL, MISSION_BODY, MISSION_HEADLINE } from '@/lib/constants';
import VideoCard from '@/components/VideoCard';
import Filters from '@/components/Filters';
import Accordion from '@/components/Accordion';
import Reveal from '@/components/Reveal';

export const dynamic = 'force-dynamic';

type SP = { q?: string; type?: string; profession?: string; status?: string; debug?: string };

const rules = [
  { n: '01', t: 'Two sources, minimum.', d: 'Every entry links at least two distinct primary sources: a video with a timestamp, a news report, an archived post or an official document. A screenshot alone is never enough.' },
  { n: '02', t: 'Their side, on the record.', d: 'Apologies, clarifications and censor-board actions sit next to the claim. If an entry is disputed, it says so plainly.' },
  { n: '03', t: 'Corrections welcome.', d: 'If something is wrong or a response is missing, tell us. Errors are fixed and the change is shown.' },
];

const faq = [
  { q: 'What does “alleged” mean here?', a: 'Each entry describes what a source shows or reports. It is not a finding of fact or law, and the archive makes no claim about anyone’s intent or motive.' },
  { q: 'How is an entry verified?', a: 'An entry is only published after an editor has checked at least two distinct primary sources, such as the original video, the news report or an archived copy of the post.' },
  { q: 'Who can be listed?', a: 'Public figures, for their public statements, performances and posts. Private individuals are not listed.' },
  { q: 'What if the person has apologised or clarified?', a: 'It goes on the entry, next to the claim, with its source. The status changes to Apologized, Scene Removed/Edited or Disputed as appropriate.' },
  { q: 'How do I report an error or send a source?', a: `Email ${CONTACT_EMAIL} with the entry and your evidence. We review every message.` },
];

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
      {/* HERO */}
      <section className="relative overflow-hidden px-5 pb-28 pt-44 md:pt-52">
        <div className="pointer-events-none absolute inset-0">
          <span className="ring h-[520px] w-[520px]" />
          <span className="ring h-[860px] w-[860px]" style={{ animationDelay: '-3.5s' }} />
          <span className="ring h-[1200px] w-[1200px]" style={{ animationDelay: '-7s' }} />
        </div>
        <div className="relative mx-auto max-w-[1240px]">
          <p className="eyebrow fade-up">Evidence-first archive{data ? ` · ${data.length} ${data.length === 1 ? 'entry' : 'entries'}` : ''}</p>
          <h1 className="display mt-6">
            <span className="mask"><span style={{ '--d': 0 } as React.CSSProperties}>Hinduism,</span></span>
            <span className="mask"><span style={{ '--d': 1 } as React.CSSProperties}>on the record.</span></span>
          </h1>
          <p className="fade-up mt-8 max-w-xl text-lg leading-relaxed text-muted" style={{ '--i': 6 } as React.CSSProperties}>
            A searchable archive of statements, scenes and controversies involving public figures, each backed by primary sources and the person’s own response.
          </p>
          <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ '--i': 7 } as React.CSSProperties}>
            <a href="#archive" className="btn">Browse the archive <span aria-hidden>↓</span></a>
            <a href="#method" className="btn-ghost">How we verify</a>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section id="why" className="scroll-mt-24 border-t border-line px-5 py-28">
        <div className="mx-auto grid max-w-[1240px] gap-10 md:grid-cols-[1fr_2fr]">
          <p className="eyebrow">Why it exists</p>
          <Reveal>
            <p className="text-3xl font-medium leading-[1.1] tracking-tight md:text-5xl">{MISSION_HEADLINE}</p>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{MISSION_BODY}</p>
          </Reveal>
        </div>
      </section>

      {/* ARCHIVE */}
      <section id="archive" className="scroll-mt-24 border-t border-line px-5 py-28">
        <div className="mx-auto max-w-[1500px]">
          <Reveal className="mb-12">
            <p className="eyebrow">The archive</p>
            <h2 className="display h2 mt-4">Search the record.</h2>
          </Reveal>

          <Filters q={sp.q} type={sp.type} profession={sp.profession} status={sp.status} />

          {error && (
            <div className="panel mx-auto max-w-lg p-6 text-center">
              <p className="font-semibold">Could not load entries.</p>
              {sp.debug && <p className="mt-2 break-words text-xs text-muted">{error.message}</p>}
            </div>
          )}
          {!error && data?.length === 0 && (
            <div className="py-24 text-center text-muted">
              <p className="text-lg">No entries match.</p>
              <p className="mt-1 text-sm">Try a different search or clear the filters.</p>
            </div>
          )}

          <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {data?.map((i, idx) => (
              <VideoCard key={i.id} i={i} media={media.get(i.id) ?? { start: 0 }} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* METHOD */}
      <section id="method" className="scroll-mt-24 border-t border-line px-5 py-28">
        <div className="mx-auto max-w-[1240px]">
          <Reveal>
            <p className="eyebrow">How we verify</p>
            <h2 className="display h2 mt-4">Three rules for<br />every entry.</h2>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
            {rules.map((r) => (
              <Reveal key={r.n} className="bg-bg p-8 md:p-10">
                <p className="text-sm text-muted">{r.n}</p>
                <h3 className="mt-10 text-2xl font-medium tracking-tight">{r.t}</h3>
                <p className="mt-4 leading-relaxed text-muted">{r.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="questions" className="scroll-mt-24 border-t border-line px-5 py-28">
        <div className="mx-auto grid max-w-[1240px] gap-14 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow">Common questions</p>
            <h2 className="display h2 mt-4">Questions,<br />answered.</h2>
            <p className="mt-6 max-w-sm text-muted">
              Something missing? Email <a className="text-fg underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </Reveal>
          <Reveal><Accordion items={faq} /></Reveal>
        </div>
      </section>
    </>
  );
}
