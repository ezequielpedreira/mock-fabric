-- Persist complete candidate attempts and make answer writes auditable and retry-safe.

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  mode text not null,
  category text,
  language text not null default 'pt-br',
  status text not null default 'in_progress',
  total_questions integer not null,
  answered_questions integer not null default 0,
  correct_answers integer not null default 0,
  score integer,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  constraint quiz_attempts_mode_check check (mode in ('training', 'exam')),
  constraint quiz_attempts_language_check check (language in ('pt-br', 'en-us', 'es', 'fr')),
  constraint quiz_attempts_status_check check (status in ('in_progress', 'completed', 'timed_out')),
  constraint quiz_attempts_total_questions_check check (total_questions >= 0),
  constraint quiz_attempts_answered_questions_check check (
    answered_questions >= 0 and answered_questions <= total_questions
  ),
  constraint quiz_attempts_correct_answers_check check (
    correct_answers >= 0 and correct_answers <= answered_questions
  ),
  constraint quiz_attempts_score_check check (score is null or score between 0 and 100)
);

alter table public.quiz_attempts enable row level security;

create index if not exists quiz_attempts_user_started_idx
  on public.quiz_attempts (user_id, started_at desc);

create index if not exists quiz_attempts_user_status_idx
  on public.quiz_attempts (user_id, status);

alter table public.user_answers
  add column if not exists attempt_id uuid,
  add column if not exists question_position integer,
  add column if not exists question_source text not null default 'local',
  add column if not exists question_snapshot jsonb not null default '{}'::jsonb,
  add column if not exists correct_answer text,
  add column if not exists language text not null default 'pt-br';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'user_answers_attempt_id_fkey'
      and conrelid = 'public.user_answers'::regclass
  ) then
    alter table public.user_answers
      add constraint user_answers_attempt_id_fkey
      foreign key (attempt_id)
      references public.quiz_attempts(id)
      on delete cascade;
  end if;

  if not exists (
    select 1
    from pg_constraint
    where conname = 'user_answers_attempt_question_key'
      and conrelid = 'public.user_answers'::regclass
  ) then
    alter table public.user_answers
      add constraint user_answers_attempt_question_key
      unique (attempt_id, question_id);
  end if;

  if not exists (
    select 1
    from pg_constraint
    where conname = 'user_answers_question_position_check'
      and conrelid = 'public.user_answers'::regclass
  ) then
    alter table public.user_answers
      add constraint user_answers_question_position_check
      check (question_position is null or question_position >= 0);
  end if;

  if not exists (
    select 1
    from pg_constraint
    where conname = 'user_answers_question_source_check'
      and conrelid = 'public.user_answers'::regclass
  ) then
    alter table public.user_answers
      add constraint user_answers_question_source_check
      check (question_source in ('local', 'supabase'));
  end if;

  if not exists (
    select 1
    from pg_constraint
    where conname = 'user_answers_language_check'
      and conrelid = 'public.user_answers'::regclass
  ) then
    alter table public.user_answers
      add constraint user_answers_language_check
      check (language in ('pt-br', 'en-us', 'es', 'fr'));
  end if;
end
$$;

create index if not exists user_answers_user_attempt_idx
  on public.user_answers (user_id, attempt_id, answered_at desc);

create index if not exists feedback_user_id_idx
  on public.feedback (user_id);

-- Minimize Data API privileges. RLS remains the row-level enforcement layer.
revoke all on table public.profiles from anon, authenticated;
grant select, insert, update on table public.profiles to authenticated;

revoke all on table public.user_answers from anon, authenticated;
grant select, insert, update, delete on table public.user_answers to authenticated;

revoke all on table public.feedback from anon, authenticated;
grant insert on table public.feedback to anon;
grant select, insert on table public.feedback to authenticated;

revoke all on table public.questions from anon, authenticated;
grant select, insert, update on table public.questions to authenticated;

revoke all on table public.admin_users from anon, authenticated;
grant select on table public.admin_users to authenticated;

revoke all on table public.quiz_attempts from anon, authenticated;
grant select, insert, update, delete on table public.quiz_attempts to authenticated;
grant all on table public.quiz_attempts to service_role;

-- Optimize ownership checks so auth.uid() is evaluated once per statement.
drop policy if exists "Users can view their own profile" on public.profiles;
create policy "Users can view their own profile"
on public.profiles for select to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
on public.profiles for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
on public.profiles for insert to authenticated
with check ((select auth.uid()) = user_id);

drop policy if exists "Users can view their own answers" on public.user_answers;
create policy "Users can view their own answers"
on public.user_answers for select to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their own answers" on public.user_answers;
create policy "Users can insert their own answers"
on public.user_answers for insert to authenticated
with check (
  (select auth.uid()) = user_id
  and (
    attempt_id is null
    or exists (
      select 1
      from public.quiz_attempts
      where id = attempt_id
        and user_id = (select auth.uid())
    )
  )
);

drop policy if exists "Users can update their own answers" on public.user_answers;
create policy "Users can update their own answers"
on public.user_answers for update to authenticated
using ((select auth.uid()) = user_id)
with check (
  (select auth.uid()) = user_id
  and (
    attempt_id is null
    or exists (
      select 1
      from public.quiz_attempts
      where id = attempt_id
        and user_id = (select auth.uid())
    )
  )
);

drop policy if exists "Users can delete their own answers" on public.user_answers;
create policy "Users can delete their own answers"
on public.user_answers for delete to authenticated
using ((select auth.uid()) = user_id);

drop policy if exists "Anyone can submit feedback" on public.feedback;
create policy "Anyone can submit feedback"
on public.feedback for insert to anon, authenticated
with check (
  ((select auth.uid()) is null and user_id is null)
  or ((select auth.uid()) = user_id)
);

drop policy if exists "Users can view their own feedback" on public.feedback;
create policy "Users can view their own feedback"
on public.feedback for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can view their own attempts"
on public.quiz_attempts for select to authenticated
using ((select auth.uid()) = user_id);

create policy "Users can create their own attempts"
on public.quiz_attempts for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their own attempts"
on public.quiz_attempts for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their own attempts"
on public.quiz_attempts for delete to authenticated
using ((select auth.uid()) = user_id);

-- Admin checks no longer need SECURITY DEFINER. The caller can only read its own row.
create policy "Users can read their own admin status"
on public.admin_users for select to authenticated
using ((select auth.uid()) = user_id);

create or replace function public.is_admin()
returns boolean
language sql
stable
security invoker
set search_path = ''
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- This event trigger function is internal and must not be callable over the Data API.
do $$
begin
  if to_regprocedure('public.rls_auto_enable()') is not null then
    revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
  end if;
end;
$$;
