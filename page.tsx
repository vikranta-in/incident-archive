import AddIncidentForm from '@/components/AddIncidentForm';
import { logout } from './actions';
import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function Admin() {
  const { data } = await supabaseAdmin().from('incident_search')
    .select('id,title,figure_name,published,source_count').order('title').limit(30);
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Admin dashboard</h1>
        <form action={logout}><button className="text-sm underline">Log out</button></form>
      </div>
      <AddIncidentForm />
      <section>
        <h2 className="mb-2 font-semibold">Recent entries</h2>
        <ul className="divide-y rounded border bg-white text-sm">
          {data?.map((i) => (
            <li key={i.id} className="flex justify-between p-2">
              <a href={`/incidents/${i.id}`} className="underline">{i.figure_name}: {i.title}</a>
              <span>{i.published ? 'Published' : 'Draft'} · {i.source_count} sources</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
