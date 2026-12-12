-- Happy Basket: شغّل الملف ده كله مرة واحدة في Supabase > SQL Editor
-- 1) عدّل الإيميلات الـ3 تحت لإيميلات الشركاء (حروف صغيرة)
create table if not exists public.members(email text primary key);
insert into public.members(email) values
  ('partner1@gmail.com'),('partner2@gmail.com'),('partner3@gmail.com')
on conflict do nothing;

create table if not exists public.ops(
  seq bigint generated always as identity,
  id text primary key,
  dev text not null,
  ts text not null,
  uname text,
  email text not null,
  type text not null,
  data jsonb not null,
  created_at timestamptz default now()
);
create unique index if not exists ops_seq_idx on public.ops(seq);

alter table public.members enable row level security;
alter table public.ops enable row level security;

drop policy if exists members_self on public.members;
create policy members_self on public.members for select to authenticated
  using (email = lower(auth.jwt()->>'email'));

drop policy if exists ops_read on public.ops;
create policy ops_read on public.ops for select to authenticated
  using (exists (select 1 from public.members m where m.email = lower(auth.jwt()->>'email')));

drop policy if exists ops_insert on public.ops;
create policy ops_insert on public.ops for insert to authenticated
  with check (email = lower(auth.jwt()->>'email')
              and exists (select 1 from public.members m where m.email = lower(auth.jwt()->>'email')));
-- مفيش سياسة update/delete: العمليات بتتضاف بس ومبتتعدلش ولا بتتمسح (سجل ثابت)
