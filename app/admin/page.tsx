import AddIncidentForm from '@/components/AddIncidentForm';
import { logout } from './actions';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Admin() {
  const { data } = await supabaseAdmin().from('incident_search')
    .select('id,title,figure_name,published,source_count').order('title').limit(30);
  return (
    <div className="mx-auto max-w-3xl space-y-8 px-5 pb-24 pt-32">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin dashboard</h1>
        <form action={logout}><button className="text-sm text-muted underline hover:text-fg">Log out</button></form>
      </div>
      <div className="panel p-6"><AddIncidentForm /></div>
      <section>
        <h2 className="mb-2 font-semibold">Recent entries</h2>
        <ul className="panel divide-y divide-line text-sm">
          {data?.map((i) => (
            <li key={i.id} className="flex justify-between gap-4 p-3">
              <a href={`/incidents/${i.id}`} className="underline-offset-2 hover:underline">{i.figure_name}: {i.title}</a>
              <span className="shrink-0 text-muted">{i.published ? 'Published' : 'Draft'} · {i.source_count} sources</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
