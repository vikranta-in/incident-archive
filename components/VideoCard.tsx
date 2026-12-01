'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import StatusBadge from './StatusBadge';
import { INCIDENT_TYPES, label } from '@/lib/constants';
import { fmtTime } from '@/lib/youtube';
import { avatarStyle, initials, type Media } from '@/lib/media';

export default function VideoCard({ i, media, index = 0 }: { i: any; media: Media; index?: number }) {
  const [preview, setPreview] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enter = () => { if (media.ytId) timer.current = setTimeout(() => setPreview(true), 700); };
  const leave = () => { if (timer.current) clearTimeout(timer.current); setPreview(false); };
  const year = i.release_year ?? (i.incident_date ? String(i.incident_date).slice(0, 4) : null);
  const meta = [i.project_title, year].filter(Boolean).join(' · ') || label(INCIDENT_TYPES, i.incident_type);

  return (
    <Link
      href={`/incidents/${i.id}`}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className="vcard fade-up block"
      style={{ '--i': index } as React.CSSProperties}
    >
      <div className="thumb relative aspect-video overflow-hidden rounded-2xl bg-zinc-900">
        {media.thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media.thumb} alt="" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center" style={avatarStyle(i.figure_name)}>
            <span className="text-5xl font-bold text-white/80">{initials(i.figure_name)}</span>
          </div>
        )}

        {preview && media.ytId && (
          <iframe
            className="pointer-events-none absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${media.ytId}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&modestbranding=1&start=${media.start}`}
            title="preview"
            allow="autoplay"
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute left-2.5 top-2.5 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium backdrop-blur">
          {label(INCIDENT_TYPES, i.incident_type)}
        </span>
        {media.ytId && media.start > 0 && (
          <span className="absolute bottom-2.5 right-2.5 rounded-md bg-black/75 px-1.5 py-0.5 text-xs font-medium">
            ▶ {fmtTime(media.start)}
          </span>
        )}
        {!preview && (
          <span className="play pointer-events-none absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-xl">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </span>
        )}
      </div>

      <div className="mt-3 flex gap-3">
        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold" style={avatarStyle(i.figure_name)}>
          {initials(i.figure_name)}
        </div>
        <div className="min-w-0">
          <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug">{i.title}</h3>
          <p className="mt-1 text-sm text-zinc-400">
            {i.figure_name} <span className="capitalize text-zinc-500">· {i.profession}</span>
          </p>
          <p className="text-xs text-zinc-500">{meta}</p>
          <div className="mt-2"><StatusBadge status={i.status} /></div>
        </div>
      </div>
    </Link>
  );
}
