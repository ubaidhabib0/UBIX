begin;
create table public.ubix_catalog (
 id integer primary key check(id=1),
 revision integer not null default 0,
 data jsonb check (jsonb_typeof(data)='object' and octet_length(data::text)<2000000)
);
insert into public.ubix_catalog(id) values (1);
alter table public.ubix_catalog enable row level security;
revoke all on public.ubix_catalog from public, anon, authenticated;
grant select on public.ubix_catalog to anon, authenticated;
grant update(data,revision) on public.ubix_catalog to authenticated;
create policy ubix_read on public.ubix_catalog for select to anon,authenticated using(true);
create function public.ubix_editor() returns boolean
language sql stable security definer set search_path='' as $$
 select exists (select 1 from auth.users where id=auth.uid()
   and lower(email)='ubaidhabiib@gmail.com' and email_confirmed_at is not null
   and deleted_at is null and (banned_until is null or banned_until < now()));
$$;
revoke all on function public.ubix_editor() from public,anon;
grant execute on function public.ubix_editor() to authenticated;
create policy ubix_update on public.ubix_catalog for update to authenticated
 using ((select public.ubix_editor())) with check ((select public.ubix_editor()));
commit;
