GRANT SELECT ON TABLE public.public_domain_poems TO anon, authenticated;
GRANT ALL ON TABLE public.public_domain_poems TO service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;
