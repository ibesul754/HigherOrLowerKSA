# تفعيل الترتيب العالمي في أربع خطوات

1. أنشئ مشروع Supabase وفعّل Anonymous Sign-Ins من Authentication. كل متصفح يحصل على هوية مجهولة مستقلة. مسح بياناته يفقده إمكانية تغيير اسمه القديم.
2. افتح SQL Editor في مشروع جديد وشغّل النص التالي كاملًا. يستخدم مخطط public الافتراضي المتاح عبر Data API.
3. انسخ Project URL دون شرطة أخيرة والمفتاح العام publishable أو anon إلى SUPABASE_URL وSUPABASE_ANON_KEY في config.js. لا تنشر secret أو service_role أبدًا.
4. انشر الملفات وجرب الاسم والسلسلة من متصفحين. تعرض اللعبة النتائج المحلية عند غياب المفاتيح أو تعذر الاتصال، ولا ترفع المحاولات القديمة.

تظهر الأسماء علنًا. اختر لقبًا دون معلومات شخصية. تُسجّل السلاسل الموجبة المكتملة بالخسارة في اللعب العادي والمؤقت فقط. النسبة تخص الإجابات، لا عدد المستخدمين الفريدين. لا توجد صلاحيات مباشرة للجداول. السياسات تمنع الوصول المباشر والدوال تقيّد التكرار وتستنتج صاحب الاسم من جلسة Auth. يشترط الخادم تسلسل إجابات مسجّلة ينتهي بخسارة ويقبل كل سلسلة مرة واحدة. انقطاع الاتصال أثناء اللعب أو فتح جولتين معًا قد يجعل السلسلة محلية فقط. النتيجة تُحسب في المتصفح ويمكن تزويرها بطلبات مخصصة، فلا تستخدمها لمنافسات تتطلب تحققًا موثوقًا. راقب حدود Auth وحصة المشروع.

```sql
begin;
create table public.leaderboard (
  id bigint generated always as identity primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  player_name text not null check (char_length(player_name) between 1 and 20
    and player_name ~ '^[A-Za-z0-9ء-غف-يً-ْ٠-٩ _-]+$'),
  streak integer not null check (streak between 1 and 100000),
  mode text not null check (char_length(mode) between 1 and 90 and mode !~ '[<>[:cntrl:]]'),
  created_at timestamptz not null default now()
);
create index on public.leaderboard (streak desc, id);
create index on public.leaderboard (owner_id, created_at desc);
create table public.question_stats (
  pair text primary key check (pair ~ '^[a-zA-Z0-9_-]{1,80}:[a-zA-Z0-9_-]{1,80}$'
    and split_part(pair,':',1) collate "C" < split_part(pair,':',2) collate "C"),
  total bigint not null check (total > 0),
  wrong bigint not null check (wrong between 0 and total)
);
create table public.answer_limits (
  owner_id uuid primary key references auth.users(id) on delete cascade,
  last_at timestamptz not null,
  current_run int not null default 0, ready int not null default 0
);
alter table public.leaderboard enable row level security;
alter table public.question_stats enable row level security;
alter table public.answer_limits enable row level security;
revoke all on public.leaderboard, public.question_stats, public.answer_limits from public, anon, authenticated;
create policy block_scores on public.leaderboard as restrictive for all to anon, authenticated using (false) with check(false);
create policy block_answers on public.question_stats as restrictive for all to anon, authenticated using (false) with check(false);
create policy block_limits on public.answer_limits as restrictive for all to anon, authenticated using (false) with check(false);

create function public.record_answer(p_pair text,p_correct boolean,p_position integer)
returns jsonb language plpgsql security definer set search_path='' as $$
declare uid uuid := auth.uid(); result jsonb;
begin
  if uid is null or p_correct is null then raise exception 'invalid answer'; end if;
  insert into public.answer_limits as l(owner_id,last_at) values(uid,now())
    on conflict(owner_id) do update set last_at=now()
    where l.last_at <= now()-interval '400 milliseconds';
  if not found then return null; end if;
  if p_position is not null then
    update public.answer_limits set
      ready=case when not p_correct and p_position=current_run+1 then current_run else 0 end,
      current_run=case when not p_correct then 0 when p_position=1 then 1
        when p_position=current_run+1 then p_position else 0 end
      where owner_id=uid;
  end if;
  insert into public.question_stats as q values(p_pair,1,(not p_correct)::int)
    on conflict(pair) do update set total=q.total+1, wrong=q.wrong+excluded.wrong
    returning jsonb_build_object('total',q.total,'wrong',q.wrong) into result;
  return result;
end $$;
create function public.record_streak(p_name text,p_streak integer,p_mode text)
returns void language plpgsql security definer set search_path='' as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'authentication required'; end if;
  update public.answer_limits set ready=0 where owner_id=uid and ready=p_streak and ready>0;
  if not found then raise exception 'no matching completed run'; end if;
  insert into public.leaderboard(owner_id,player_name,streak,mode)
    values(uid,coalesce(nullif(btrim(p_name),''),'مجهول'),p_streak,p_mode);
  delete from public.leaderboard where owner_id=uid and id in
    (select id from public.leaderboard where owner_id=uid order by streak desc,id offset 20);
end $$;
create function public.rename_player(p_name text)
returns void language sql security definer set search_path='' as $$
  update public.leaderboard set player_name=coalesce(nullif(btrim(p_name),''),'مجهول')
  where owner_id=auth.uid();
$$;
create function public.top_streaks()
returns table(player_name text,streak integer,mode text)
language sql stable security definer set search_path='' as $$
  select player_name,streak,mode from public.leaderboard
  where auth.uid() is not null order by streak desc,id limit 20;
$$;
revoke execute on function public.record_answer(text,boolean,integer), public.record_streak(text,integer,text),
  public.rename_player(text), public.top_streaks() from public, anon, authenticated;
grant execute on function public.record_answer(text,boolean,integer), public.record_streak(text,integer,text),
  public.rename_player(text), public.top_streaks() to authenticated;
commit;
```
