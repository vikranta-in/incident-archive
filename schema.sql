create extension if not exists pgcrypto;

create table figures (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  profession text not null check (profession in
    ('actor','director','producer','writer','musician','comedian','politician','influencer','other')),
  created_at timestamptz not null default now()
);

create table incidents (
  id uuid primary key default gen_random_uuid(),
  figure_id uuid not null references figures(id) on delete restrict,
  incident_type text not null check (incident_type in
    ('movie_scene','public_statement','social_media_post','off_screen_act')),
  title text not null,
  project_title text,
  release_year int check (release_year between 1890 and 2100),
  incident_date date,
  summary text not null,
  status text not null default 'unaddressed' check (status in
    ('apologized','scene_removed_edited','unaddressed','disputed')),
  status_notes text,
  response_summary text,
  censor_action text,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table sources (
  id uuid primary key default gen_random_uuid(),
  incident_id uuid not null references incidents(id) on delete cascade,
  kind text not null check (kind in ('youtube','image','news','social_archive','other')),
  url text not null check (url ~* '^https?://'),
  label text,
  publisher text,
  timestamp_seconds int check (timestamp_seconds >= 0),
  archive_url text check (archive_url is null or archive_url ~* '^https?://'),
  created_at timestamptz not null default now()
);

create index on incidents (published, incident_date desc);
create index on sources (incident_id);
create index on figures (lower(name));

create view incident_search with (security_invoker = true) as
select i.id, i.title, i.summary, i.incident_type, i.project_title, i.release_year,
       i.incident_date, i.status, i.status_notes, i.response_summary, i.censor_action,
       i.published, f.name as figure_name, f.profession,
       (select count(*) from sources s where s.incident_id = i.id) as source_count
from incidents i join figures f on f.id = i.figure_id;

alter table figures enable row level security;
alter table incidents enable row level security;
alter table sources enable row level security;

create policy "public read figures" on figures for select using (true);
create policy "public read published incidents" on incidents for select using (published);
create policy "public read sources of published" on sources for select
  using (exists (select 1 from incidents i where i.id = incident_id and i.published));

create or replace function create_incident(p jsonb) returns uuid
language plpgsql as $$
declare
  fid uuid; iid uuid; s jsonb; n int; n_distinct int; n_strong int;
begin
  n := coalesce(jsonb_array_length(p->'sources'), 0);
  select count(distinct lower(x->>'url')),
         count(*) filter (where x->>'kind' <> 'image')
    into n_distinct, n_strong
    from jsonb_array_elements(p->'sources') x;
  if n_distinct < 2 then raise exception 'At least two distinct source URLs are required'; end if;
  if n_strong < 1 then raise exception 'At least one source must be a video, news article or other non-screenshot source'; end if;

  insert into figures (name, profession) values (p->>'figure_name', p->>'profession')
    on conflict (name) do update set name = excluded.name
    returning id into fid;

  insert into incidents (figure_id, incident_type, title, project_title, release_year, incident_date,
                         summary, status, status_notes, response_summary, censor_action, published)
  values (fid, p->>'incident_type', p->>'title', nullif(p->>'project_title',''),
          nullif(p->>'release_year','')::int, nullif(p->>'incident_date','')::date,
          p->>'summary', p->>'status', nullif(p->>'status_notes',''),
          nullif(p->>'response_summary',''), nullif(p->>'censor_action',''),
          coalesce((p->>'published')::boolean, false))
  returning id into iid;

  for s in select * from jsonb_array_elements(p->'sources') loop
    insert into sources (incident_id, kind, url, label, publisher, timestamp_seconds, archive_url)
    values (iid, s->>'kind', s->>'url', nullif(s->>'label',''), nullif(s->>'publisher',''),
            nullif(s->>'timestamp_seconds','')::int, nullif(s->>'archive_url',''));
  end loop;
  return iid;
end $$;
