-- Run once in the Supabase SQL editor before uploading the purchased draft files.
-- Files remain private; authenticated TRANA users can request signed preview URLs.
insert into storage.buckets (id, name, public)
values ('legal-draft-library', 'legal-draft-library', false)
on conflict (id) do update set public = false;

drop policy if exists "Authenticated users can read draft library" on storage.objects;
create policy "Authenticated users can read draft library"
on storage.objects
for select
to authenticated
using (bucket_id = 'legal-draft-library');
