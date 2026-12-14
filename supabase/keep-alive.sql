-- Run once in the Supabase SQL Editor, before merging the keep-alive branch.
create table if not exists public.keep_alive (id int primary key);
insert into public.keep_alive (id) values (1) on conflict do nothing;

alter table public.keep_alive enable row level security;
grant select on public.keep_alive to anon;

drop policy if exists "read keep_alive" on public.keep_alive;
create policy "read keep_alive" on public.keep_alive for select to anon using (true);
