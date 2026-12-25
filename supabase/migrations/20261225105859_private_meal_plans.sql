create table public.meal_plans (
  user_id uuid primary key references auth.users(id) on delete cascade,
  snapshot jsonb not null check (
    jsonb_typeof(snapshot) = 'object'
    and snapshot ?& array['profile','week','offset']
    and jsonb_typeof(snapshot->'profile') = 'object'
    and jsonb_array_length(snapshot->'week') = 7
    and octet_length(snapshot::text) <= 8192
  )
);

alter table public.meal_plans enable row level security;
revoke all on public.meal_plans from public, anon, authenticated;
grant select, insert, update, delete on public.meal_plans to authenticated;

create policy "Each user manages only their own week"
  on public.meal_plans for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
