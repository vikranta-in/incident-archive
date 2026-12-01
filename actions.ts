'use server';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { COOKIE, verifyToken } from '@/lib/auth';
import { supabaseAdmin } from '@/lib/supabase';

export type FormState = { error?: string; ok?: string };

export async function createIncident(_: FormState, fd: FormData): Promise<FormState> {
  // Re-check auth: server actions are public endpoints, middleware alone isn't enough
  if (!(await verifyToken((await cookies()).get(COOKIE)?.value))) redirect('/admin/login');

  const g = (k: string) => String(fd.get(k) ?? '').trim();
  const urls = fd.getAll('source_url').map(String);
  const sources = urls
    .map((url, idx) => ({
      url: url.trim(),
      kind: String(fd.getAll('source_kind')[idx]),
      label: String(fd.getAll('source_label')[idx] ?? '').trim(),
      publisher: String(fd.getAll('source_publisher')[idx] ?? '').trim(),
      timestamp_seconds: String(fd.getAll('source_ts')[idx] ?? '').trim(),
      archive_url: String(fd.getAll('source_archive')[idx] ?? '').trim(),
    }))
    .filter((s) => s.url);

  for (const s of sources) {
    try {
      if (!/^https?:$/.test(new URL(s.url).protocol)) throw 0;
    } catch {
      return { error: `Invalid URL: ${s.url}` };
    }
  }
  if (new Set(sources.map((s) => s.url.toLowerCase())).size < 2)
    return { error: 'At least two distinct source links are required.' };
  if (!sources.some((s) => s.kind !== 'image'))
    return { error: 'At least one source must be a video, news article or other non-screenshot source.' };
  if (!g('figure_name') || !g('title') || !g('summary')) return { error: 'Name, title and summary are required.' };

  const { error } = await supabaseAdmin().rpc('create_incident', {
    p: {
      figure_name: g('figure_name'), profession: g('profession'), incident_type: g('incident_type'),
      title: g('title'), project_title: g('project_title'), release_year: g('release_year'),
      incident_date: g('incident_date'), summary: g('summary'), status: g('status'),
      status_notes: g('status_notes'), response_summary: g('response_summary'),
      censor_action: g('censor_action'), published: fd.get('published') === 'on', sources,
    },
  });
  if (error) return { error: error.message };

  revalidatePath('/');
  return { ok: 'Entry saved.' };
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect('/admin/login');
}
