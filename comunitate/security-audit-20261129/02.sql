BEGIN;
REVOKE ALL PRIVILEGES ON public.community_feed, public.community_public_profiles FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.community_feed, public.community_public_profiles TO anon, authenticated;
COMMIT;