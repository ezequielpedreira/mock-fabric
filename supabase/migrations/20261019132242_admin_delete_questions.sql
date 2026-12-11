-- Allow only authenticated administrators to permanently remove questions.
-- Candidate answer history remains intact because answers keep a question snapshot.

revoke delete on table public.questions from anon;
grant delete on table public.questions to authenticated;

drop policy if exists "Admins can delete questions" on public.questions;
create policy "Admins can delete questions"
on public.questions
for delete
to authenticated
using ((select public.is_admin()));
