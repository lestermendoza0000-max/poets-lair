POET'S LAIR — CRAWLABLE POEM URL UPGRADE

Package contents:
- index.html: current frontend updated so poem title links and Share use /poem/<UUID>
- netlify/functions/poem.js: server-rendered HTML for a single published poem (SEO title, description, canonical, Open Graph, JSON-LD)
- netlify/functions/sitemap.js: dynamic sitemap generated from non-deleted poems
- netlify.toml: Netlify functions + rewrite routes
- robots.txt: crawler rules and sitemap pointer
- sitemap.xml: simple fallback sitemap (Netlify rewrite serves dynamic sitemap endpoint)

Deploy:
1. Upload all package files to the root of the GitHub repository poets-lair, preserving netlify/functions folders.
2. Netlify build settings: branch main; base directory blank; build command blank; publish directory .; functions directory netlify/functions.
3. Deploy. Verify homepage, /poem/<known-poem-UUID>, /sitemap.xml, and /robots.txt.

The functions use the Supabase publishable key (public browser key), not a service-role/secret key. Database RLS must allow public SELECT on poems where is_deleted=false for unauthenticated readers, or the function pages/sitemap won't be able to retrieve published poems.

No schema changes are included. Only public, non-deleted poems are served/listed.
