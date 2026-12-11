alter table public.feedback
  add column if not exists category text not null default 'suggestion';

alter table public.feedback
  drop constraint if exists feedback_category_check;

alter table public.feedback
  add constraint feedback_category_check
  check (category in ('compliment', 'suggestion', 'problem', 'other'));
