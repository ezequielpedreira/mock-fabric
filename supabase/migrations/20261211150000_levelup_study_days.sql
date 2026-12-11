-- Integração com o LevelUp 100.
-- O LevelUp busca, a cada poucos minutos, o resumo de estudo do dia de cada pessoa
-- (questões respondidas, acertos, tempo e certificação) e marca o check-in da turma da DP.
-- O acesso é protegido por uma chave compartilhada: aqui fica só o hash dela.

create schema if not exists private;

create table if not exists private.integration_keys (
  name text primary key,
  key_hash text not null,
  created_at timestamptz not null default now()
);
revoke all on private.integration_keys from public, anon, authenticated;

create or replace function public.levelup_study_days(p_key text, p_since timestamptz default now() - interval '1 day')
returns table (
  email text,
  study_date date,
  answers integer,
  correct integer,
  seconds integer,
  dp600 integer,
  dp700 integer,
  top_category text,
  exam_score integer,
  last_answer_at timestamptz
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_key is null or not exists (
    select 1 from private.integration_keys k
    where k.name = 'levelup' and k.key_hash = encode(extensions.digest(p_key, 'sha256'), 'hex')
  ) then
    raise exception 'invalid_key' using errcode = '28000';
  end if;

  return query
  with days as (
    -- Dias (horário de Brasília) com alguma resposta nova desde p_since.
    select distinct ua.user_id, (ua.answered_at at time zone 'America/Sao_Paulo')::date as d
    from public.user_answers ua
    where ua.answered_at > greatest(p_since, now() - interval '3 days')
  )
  select
    u.email::text,
    days.d,
    count(ua.*)::integer,
    count(*) filter (where ua.is_correct)::integer,
    least(coalesce(sum(least(greatest(ua.time_spent, 0), 600)), 0), 86400)::integer,
    count(*) filter (where coalesce(ua.question_snapshot->>'certification', 'DP-600') <> 'DP-700')::integer,
    count(*) filter (where ua.question_snapshot->>'certification' = 'DP-700')::integer,
    (select ua2.category from public.user_answers ua2
      where ua2.user_id = days.user_id and (ua2.answered_at at time zone 'America/Sao_Paulo')::date = days.d
      group by ua2.category order by count(*) desc limit 1),
    (select max(qa.score) from public.quiz_attempts qa
      where qa.user_id = days.user_id and qa.mode = 'exam' and qa.status = 'completed'
        and (qa.completed_at at time zone 'America/Sao_Paulo')::date = days.d),
    max(ua.answered_at)
  from days
  join auth.users u on u.id = days.user_id
  join public.user_answers ua on ua.user_id = days.user_id
    and (ua.answered_at at time zone 'America/Sao_Paulo')::date = days.d
  where u.email is not null
  group by u.email, days.user_id, days.d;
end;
$$;

revoke all on function public.levelup_study_days(text, timestamptz) from public;
grant execute on function public.levelup_study_days(text, timestamptz) to anon, authenticated;
