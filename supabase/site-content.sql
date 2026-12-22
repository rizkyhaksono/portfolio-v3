-- Run once in the Supabase SQL editor. The service-role key cannot apply DDL.
-- Safe to re-run.

alter table public.projects add column if not exists highlight_rank smallint;

alter table public.projects drop constraint if exists projects_highlight_rank_check;
alter table public.projects
  add constraint projects_highlight_rank_check
  check (highlight_rank is null or highlight_rank between 1 and 3);

create unique index if not exists projects_highlight_rank_key
  on public.projects (highlight_rank)
  where highlight_rank is not null;

create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  resume_url text not null default '',
  role text not null,
  location text not null,
  bio text not null,
  email text not null,
  github_url text not null,
  linkedin_url text not null
);

insert into public.site_settings (id, resume_url, role, location, bio, email, github_url, linkedin_url)
values (
  1,
  'https://drive.google.com/drive/folders/1JRikr6zmTgyCznbtEgFto78ZHt8NdJMT?usp=sharing',
  'Senior AI engineer at Sarana AI',
  'Malang, East Java',
  E'Senior AI engineer at Sarana AI in Malang, East Java, building LLM systems for production: retrieval and embeddings, MCP integrations, and agents that run on AWS.\n\nI ship end-to-end products in Next.js, Go and Python, from Info Pangan Jakarta, the city''s official food price monitor, to platforms for Adaro and Biofarma, with CI/CD I can rely on.\n\nI studied informatics at Universitas Muhammadiyah Malang and graduated cum laude.',
  'mrizkyhaksono@gmail.com',
  'https://github.com/rizkyhaksono',
  'https://linkedin.com/in/rizkyhaksono'
)
on conflict (id) do nothing;

alter table public.site_settings enable row level security;

drop policy if exists site_settings_public_read on public.site_settings;
create policy site_settings_public_read on public.site_settings
  for select
  using (true);
