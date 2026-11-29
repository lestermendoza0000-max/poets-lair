# Poet's Lair feature update

- Private cloud drafts are stored in public.poem_drafts with row-level security restricted to each author.
- Published poems can include public artwork uploaded to the poem-artwork Storage bucket (JPG, PNG, WebP; max 5 MB).
- Existing poem_collections and poem_collection_items tables power personal public/private collections.
- Explore ranks poems by reader engagement and freshness; Home remains a diverse curated feed.
- Database migration: supabase/migrations/20261129030000_poem_drafts_artwork.sql.
