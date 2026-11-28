-- Give anonymous users read access to published comments through the
-- explicitly projected view only. The view owner is postgres, so its WHERE
-- clause is the row-level boundary; do not add private columns here.
ALTER VIEW public.community_public_comments
  SET (security_invoker = false, security_barrier = true);

-- The view previously had broader explicit ACLs. Reset them and grant read
-- access only to the two roles that consume the public projection.
REVOKE ALL PRIVILEGES ON TABLE public.community_public_comments
  FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.community_public_comments
  TO anon, authenticated;

-- Remove anonymous table-level and column-level access. Keep authenticated
-- grants and all existing RLS policies intact for the application.
REVOKE ALL PRIVILEGES ON TABLE public.comments
  FROM PUBLIC, anon;
REVOKE SELECT (id, post_id, author_id, body, status, created_at, author_username)
  ON TABLE public.comments
  FROM PUBLIC, anon;

-- Manual rollback (restores the SECURITY INVOKER design). This deliberately
-- restores only the source-column SELECT grants needed by the view. It also
-- restores direct anon reads of those columns, so use only as an emergency
-- rollback after reviewing that security trade-off.
-- BEGIN;
-- ALTER VIEW public.community_public_comments
--   SET (security_invoker = true, security_barrier = true);
-- REVOKE ALL PRIVILEGES ON TABLE public.community_public_comments
--   FROM PUBLIC, anon, authenticated;
-- GRANT SELECT ON TABLE public.community_public_comments
--   TO anon, authenticated;
-- REVOKE ALL PRIVILEGES ON TABLE public.comments
--   FROM PUBLIC, anon;
-- REVOKE SELECT (id, post_id, author_id, body, status, created_at, author_username)
--   ON TABLE public.comments
--   FROM PUBLIC, anon;
-- GRANT SELECT (id, post_id, body, created_at, author_username)
--   ON TABLE public.comments
--   TO anon;
-- COMMIT;
