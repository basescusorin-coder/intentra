BEGIN;
GRANT ALL PRIVILEGES ON public.community_feed, public.community_public_profiles TO anon, authenticated;
COMMIT;