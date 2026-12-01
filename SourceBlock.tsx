import { parseYouTube, fmtTime } from '@/lib/youtube';

export default function SourceBlock({ s }: { s: any }) {
  const yt = s.kind === 'youtube' ? parseYouTube(s.url) : null;
  const start = s.timestamp_seconds ?? yt?.start ?? 0;

  return (
    <li className="rounded-lg border bg-white p-4">
      <p className="text-sm font-medium">{s.label || s.publisher || new URL(s.url).hostname}</p>

      {yt && (
        <div className="mt-2 aspect-video overflow-hidden rounded">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${yt.id}?start=${start}`}
            title={s.label ?? 'Video'}
            loading="lazy"
            allowFullScreen
          />
        </div>
      )}

      {s.kind === 'image' && (
        <a href={s.url} target="_blank" rel="noopener noreferrer">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.url} alt={s.label ?? 'Screenshot'} loading="lazy" className="mt-2 max-h-[480px] rounded border" />
        </a>
      )}

      <div className="mt-2 flex flex-wrap gap-x-4 text-sm">
        <a className="text-blue-700 underline" href={s.url} target="_blank" rel="noopener noreferrer">
          Original source{start ? ` (from ${fmtTime(start)})` : ''}
        </a>
        {s.archive_url && (
          <a className="text-blue-700 underline" href={s.archive_url} target="_blank" rel="noopener noreferrer">
            Archived copy
          </a>
        )}
        {s.publisher && <span className="text-stone-500">{s.publisher}</span>}
      </div>
    </li>
  );
}
