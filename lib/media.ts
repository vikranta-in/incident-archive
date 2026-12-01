import { parseYouTube } from './youtube';

export type Media = { thumb?: string; ytId?: string; start: number };

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export function buildMedia(rows: any[] | null | undefined) {
  const m = new Map<string, Media>();
  for (const s of rows ?? []) {
    const cur = m.get(s.incident_id) ?? { start: 0 };
    if (s.kind === 'youtube' && !cur.ytId) {
      const yt = parseYouTube(s.url);
      if (yt) {
        cur.ytId = yt.id;
        cur.start = s.timestamp_seconds ?? yt.start;
        cur.thumb = ytThumb(yt.id);
      }
    } else if (s.kind === 'image' && !cur.thumb) {
      cur.thumb = s.url;
    }
    m.set(s.incident_id, cur);
  }
  return m;
}

export function avatarStyle(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return { background: `linear-gradient(135deg,hsl(${h} 80% 55%),hsl(${(h + 50) % 360} 80% 45%))` };
}

export const initials = (n: string) =>
  n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
