'use client';
import { useActionState, useState } from 'react';
import { createIncident, type FormState } from '@/app/admin/actions';
import { PROFESSIONS, INCIDENT_TYPES, STATUSES, SOURCE_KINDS } from '@/lib/constants';

const inp = 'w-full rounded border bg-white p-2 text-sm';

export default function AddIncidentForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createIncident, {});
  const [rows, setRows] = useState([0, 1]);

  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <input name="figure_name" required placeholder="Name of public figure" className={inp} />
        <select name="profession" className={inp}>{PROFESSIONS.map((p) => <option key={p}>{p}</option>)}</select>
        <select name="incident_type" className={inp}>
          {INCIDENT_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <input type="date" name="incident_date" className={inp} />
        <input name="project_title" placeholder="Movie / project title (optional)" className={inp} />
        <input type="number" name="release_year" placeholder="Release year" className={inp} />
      </div>
      <input name="title" required placeholder="Short neutral title" className={inp} />
      <textarea name="summary" required rows={4} className={inp}
        placeholder="Factual summary: what was said/shown, where, when. No opinion or characterisation." />
      <select name="status" className={inp}>{STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}</select>
      <textarea name="status_notes" rows={2} className={inp} placeholder="Status notes (e.g. why disputed)" />
      <textarea name="response_summary" rows={2} className={inp} placeholder="Person's public response / apology / clarification" />
      <input name="censor_action" className={inp} placeholder="Censor board / regulatory action (with reference)" />

      <fieldset className="space-y-3 rounded border p-3">
        <legend className="px-1 text-sm font-semibold">Sources (minimum 2)</legend>
        {rows.map((r) => (
          <div key={r} className="grid gap-2 rounded bg-stone-100 p-2 md:grid-cols-6">
            <select name="source_kind" className={inp}>{SOURCE_KINDS.map((k) => <option key={k.value} value={k.value}>{k.label}</option>)}</select>
            <input name="source_url" placeholder="URL (https://…)" className={`${inp} md:col-span-3`} />
            <input name="source_label" placeholder="Label" className={inp} />
            <input name="source_publisher" placeholder="Publisher" className={inp} />
            <input name="source_ts" type="number" placeholder="Start (seconds)" className={inp} />
            <input name="source_archive" placeholder="Archive.org / archive.ph URL" className={`${inp} md:col-span-4`} />
            {rows.length > 2 && (
              <button type="button" onClick={() => setRows(rows.filter((x) => x !== r))} className="text-sm text-red-700">Remove</button>
            )}
          </div>
        ))}
        <button type="button" onClick={() => setRows([...rows, Math.max(...rows) + 1])} className="text-sm text-blue-700">+ Add source</button>
      </fieldset>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" /> Publish now (leave unchecked to save as draft)
      </label>
      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state.ok && <p className="text-sm text-green-700">{state.ok}</p>}
      <button disabled={pending} className="rounded bg-stone-900 px-4 py-2 text-white disabled:opacity-50">
        {pending ? 'Saving…' : 'Save entry'}
      </button>
    </form>
  );
}
