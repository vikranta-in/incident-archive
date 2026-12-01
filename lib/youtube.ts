function parseT(t: string | null): number {
  if (!t) return 0;
  if (/^\d+$/.test(t)) return parseInt(t, 10);
  const m = t.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/);
  return m ? (+(m[1] || 0)) * 3600 + (+(m[2] || 0)) * 60 + (+(m[3] || 0)) : 0;
}

export function parseYouTube(raw: string): { id: string; start: number } | null {
  try {
    const u = new URL(raw);
    let id: string | null = null;
    if (u.hostname === 'youtu.be') id = u.pathname.slice(1);
    else if (u.hostname.endsWith('youtube.com')) {
      id = u.searchParams.get('v') ?? u.pathname.match(/\/(?:embed|shorts)\/([\w-]{11})/)?.[1] ?? null;
    }
    if (!id || !/^[\w-]{11}$/.test(id)) return null;
    return { id, start: parseT(u.searchParams.get('t') ?? u.searchParams.get('start')) };
  } catch {
    return null;
  }
}

export const fmtTime = (s: number) =>
  `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
