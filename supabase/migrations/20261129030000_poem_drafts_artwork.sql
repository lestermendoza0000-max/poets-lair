ALTER TABLE public.poems ADD COLUMN IF NOT EXISTS image_url text;

CREATE TABLE IF NOT EXISTS public.poem_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL DEFAULT '',
  author_name text NOT NULL DEFAULT '',
  language text NOT NULL DEFAULT 'English',
  classification text NOT NULL DEFAULT 'Fanmade',
  body text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  allow_critique boolean NOT NULL DEFAULT false,
  image_url text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.poem_drafts ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Authors manage own poem drafts" ON public.poem_drafts;
CREATE POLICY "Authors manage own poem drafts" ON public.poem_drafts
  FOR ALL TO authenticated USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

INSERT INTO storage.buckets (id,name,public,file_size_limit,allowed_mime_types)
VALUES ('poem-artwork','poem-artwork',true,5242880,ARRAY['image/jpeg','image/png','image/webp'])
ON CONFLICT (id) DO UPDATE SET public=true,file_size_limit=5242880,allowed_mime_types=ARRAY['image/jpeg','image/png','image/webp'];
DROP POLICY IF EXISTS "Public can view poem artwork" ON storage.objects;
CREATE POLICY "Public can view poem artwork" ON storage.objects FOR SELECT TO anon,authenticated USING (bucket_id='poem-artwork');
DROP POLICY IF EXISTS "Poets upload own poem artwork" ON storage.objects;
CREATE POLICY "Poets upload own poem artwork" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id='poem-artwork' AND (storage.foldername(name))[1]=auth.uid()::text);
DROP POLICY IF EXISTS "Poets update own poem artwork" ON storage.objects;
CREATE POLICY "Poets update own poem artwork" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id='poem-artwork' AND (storage.foldername(name))[1]=auth.uid()::text) WITH CHECK (bucket_id='poem-artwork' AND (storage.foldername(name))[1]=auth.uid()::text);
DROP POLICY IF EXISTS "Poets delete own poem artwork" ON storage.objects;
CREATE POLICY "Poets delete own poem artwork" ON storage.objects FOR DELETE TO authenticated USING (bucket_id='poem-artwork' AND (storage.foldername(name))[1]=auth.uid()::text);
