import Link from 'next/link';
import StatusBadge from './StatusBadge';
import { avatarStyle, initials, type Media } from '@/lib/media';

export default function RelatedCard({ i, media }: { i: any; media: Media }) {
  return (
    <Link href={`/incidents/${i.id}`} className="group flex gap-3 rounded-xl p-1.5 transition hover:bg-white/5">
      <div className="relative aspect-video w-[168px] shrink-0 overflow-hidden rounded-lg bg-zinc-900">
        {media.thumb ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={media.thumb} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-2xl font-bold text-white/80" style={avatarStyle(i.figure_name)}>
            {initials(i.figure_name)}
          </div>
        )}
      </div>
      <div className="min-w-0">
        <h4 className="line-clamp-2 text-sm font-semibold leading-snug">{i.title}</h4>
        <p className="mt-1 text-xs text-zinc-400">{i.figure_name}</p>
        <div className="mt-1.5"><StatusBadge status={i.status} /></div>
      </div>
    </Link>
  );
}
