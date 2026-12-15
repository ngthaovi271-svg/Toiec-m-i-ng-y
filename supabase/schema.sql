-- Chạy trong Supabase: SQL Editor → New query → dán toàn bộ file → Run.

-- Tiến độ chung (XP, chuỗi ngày, bài đã học) — 1 dòng mỗi người
create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Thẻ ôn tập ngắt quãng — 1 dòng mỗi từ mỗi người
create table if not exists public.cards (
  user_id uuid not null references auth.users(id) on delete cascade,
  k text not null,
  data jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, k)
);

alter table public.progress enable row level security;
alter table public.cards enable row level security;

drop policy if exists "own progress" on public.progress;
create policy "own progress" on public.progress for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "own cards" on public.cards;
create policy "own cards" on public.cards for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Đếm lượt chấm bài AI mỗi ngày (chỉ máy chủ được đọc/ghi)
create table if not exists public.grade_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  count int not null default 0,
  primary key (user_id, day)
);
alter table public.grade_usage enable row level security; -- không có policy: client không truy cập được

create or replace function public.use_grade_quota(p_user uuid, p_limit int)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare c int;
begin
  insert into grade_usage (user_id, day, count)
  values (p_user, (now() at time zone 'Asia/Ho_Chi_Minh')::date, 1)
  on conflict (user_id, day) do update set count = grade_usage.count + 1
  returning count into c;
  return c <= p_limit;
end
$$;

revoke all on function public.use_grade_quota(uuid, int) from public, anon, authenticated;
grant execute on function public.use_grade_quota(uuid, int) to service_role;
