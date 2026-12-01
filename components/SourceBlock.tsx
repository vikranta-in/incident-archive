import { parseYouTube, fmtTime } from '@/lib/youtube';
import { label, SOURCE_KINDS } from '@/lib/constants';

function host(u: string) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } }

export default function SourceBlock({ s, n, embed = true }: { s: any; n: number; embed?: boolean }) {
  const yt = s.kind === 'youtube' ? parseYouTube(s.url) : null;
  const start = s.timestamp_seconds ?? yt?.start ?? 0;

  return (
    <li className="panel p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold">{n}</span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{s.label || s.publisher || host(s.url)}</p>
          <p className="text-xs text-zinc-500">
            {label(SOURCE_KINDS, s.kind)} · {host(s.url)}{s.publisher && s.label ? ` · ${s.publisher}` : ''}
          </p>

          {embed && yt && (
            <div className="mt-3 aspect-video overflow-hidden rounded-xl">
              <iframe className="h-full w-full" loading="lazy" allowFullScreen title={s.label ?? 'Video'}
                src={`https://www.youtube-nocookie.com/embed/${yt.id}?start=${start}&rel=0`} />
            </div>
          )}
          {embed && s.kind === 'image' && (
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.url} alt={s.label ?? 'Screenshot'} loading="lazy" className="mt-3 max-h-[480px] rounded-xl border border-white/10" />
            </a>
          )}

          <div className="mt-3 flex flex-wrap gap-2 text-sm">
            <a href={s.url} target="_blank" rel="noopener noreferrer"
              className="rounded-lg bg-white/10 px-3 py-1 transition hover:bg-white/20">
              Open source{start ? ` (from ${fmtTime(start)})` : ''} ↗
            </a>
            {s.archive_url && (
              <a href={s.archive_url} target="_blank" rel="noopener noreferrer"
                className="rounded-lg bg-white/10 px-3 py-1 transition hover:bg-white/20">
                Archived copy ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
