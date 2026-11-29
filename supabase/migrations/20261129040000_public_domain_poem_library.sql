CREATE TABLE IF NOT EXISTS public.public_domain_poems (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  author_name text NOT NULL,
  language text NOT NULL CHECK (language IN (
    'English','Mandarin Chinese','Hindi','Spanish','Arabic','Bengali',
    'Portuguese','Russian','Japanese','Punjabi','German','Javanese',
    'Korean','French','Telugu','Marathi','Turkish','Tamil','Vietnamese',
    'Urdu','Filipino','Latin','Ilokano'
  )),
  body text NOT NULL,
  line_count integer NOT NULL CHECK (line_count BETWEEN 13 AND 74),
  source_url text NOT NULL,
  rights_evidence_url text NOT NULL,
  rights_basis text NOT NULL CHECK (rights_basis IN ('public_domain','cc0')),
  source_license text NOT NULL,
  author_death_year integer,
  country_of_origin text,
  rights_notes text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','verified','rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT public_domain_poems_nonblank CHECK (
    length(trim(title)) > 0 AND length(trim(author_name)) > 0
    AND length(trim(body)) > 0 AND length(trim(source_url)) > 0
    AND length(trim(rights_evidence_url)) > 0
  )
);

CREATE INDEX IF NOT EXISTS public_domain_poems_language_status_idx
  ON public.public_domain_poems(language, status, title);

ALTER TABLE public.public_domain_poems ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read verified public-domain poems" ON public.public_domain_poems;
CREATE POLICY "Public can read verified public-domain poems"
  ON public.public_domain_poems
  FOR SELECT TO anon, authenticated
  USING (status = 'verified');

COMMENT ON TABLE public.public_domain_poems IS
  'Curated read-only poetry library. Only records with documented public-domain or CC0 evidence are published. Line count is restricted to 13-74.';
