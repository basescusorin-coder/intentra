-- Hold posts that include photos for MFA moderator review before publication.
-- Old clients remain compatible: the new marker defaults to false, so posts
-- without photos keep the existing automatic-publication behavior.

ALTER TABLE public.posts
  ADD COLUMN IF NOT EXISTS media_review_required boolean DEFAULT false;

UPDATE public.posts
SET media_review_required = false
WHERE media_review_required IS NULL;

ALTER TABLE public.posts
  ALTER COLUMN media_review_required SET DEFAULT false,
  ALTER COLUMN media_review_required SET NOT NULL;

-- The application may mark a user's own post for review when photos are added.
-- The trigger below prevents owners from clearing the marker after staging.
GRANT UPDATE (media_review_required) ON public.posts TO authenticated;

DO $bucket_guard$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM storage.buckets
    WHERE id = 'community-images' AND public = false
  ) THEN
    RAISE EXCEPTION 'community-images must exist and remain private';
  END IF;
END;
$bucket_guard$;

-- Keep upload eligibility owner-only and pending-only in DEV as well as PROD.
CREATE OR REPLACE FUNCTION community_private.community_can_upload_post(p_post_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.posts p
    WHERE p.id = p_post_id
      AND p.status = 'pending'
      AND p.author_id = (SELECT auth.uid())
  )
$function$;

CREATE OR REPLACE FUNCTION community_private.community_auto_publish_post()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  content text;
  verified boolean;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    -- Moderator approvals/rejections remain authoritative and audited by the
    -- existing community_moderate_post RPC.
    IF public.community_is_admin()
       AND NEW.status IS DISTINCT FROM OLD.status THEN
      NEW.media_review_required := false;
      RETURN NEW;
    END IF;
    IF OLD.status IN ('removed', 'rejected') THEN
      RETURN NEW;
    END IF;
    -- Existing image records also keep an edited post in the review queue,
    -- even if a client tries to clear the marker.
    IF OLD.media_review_required OR NEW.media_review_required OR EXISTS (
      SELECT 1 FROM public.post_images i WHERE i.post_id = NEW.id
    ) THEN
      NEW.media_review_required := true;
      NEW.status := 'pending';
      RETURN NEW;
    END IF;
  ELSIF NEW.media_review_required THEN
    NEW.status := 'pending';
    RETURN NEW;
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM auth.users u
    WHERE u.id = NEW.author_id AND u.email_confirmed_at IS NOT NULL
  ) INTO verified;
  content := lower(coalesce(NEW.title, '') || ' ' || coalesce(NEW.body, '') || ' ' || coalesce(NEW.city, ''));
  IF verified
     AND NEW.category IN ('free', 'sale', 'question')
     AND content !~ '(https?://|www[.]|[[:alnum:]._%+-]+@[[:alnum:].-]+[.][a-z]{2,}|[+]?[0-9][0-9 .()/-]{7,}[0-9])'
     AND content !~ '(telegram|whatsapp|crypto|bitcoin|usdt|casino|pariuri|credit rapid|împrumut rapid|pasaport fals|pașaport fals|arme de foc|droguri)' THEN
    NEW.status := 'published';
  ELSE
    NEW.status := 'pending';
  END IF;
  RETURN NEW;
END
$function$;

-- Rollback (run only after a separate owner GO):
-- 1. Keep PHOTO_UPLOAD_ENABLED=false and roll the app back to the pre-migration
--    commit first; the current app sends media_review_required on writes.
-- 2. Confirm there are no staged photo posts. This guard deliberately aborts
--    rather than publishing an unresolved listing during rollback.
-- 3. Then restore the prior upload/autopublish rules and remove the marker:
/*
DO $rollback_guard$
BEGIN
  IF EXISTS (
    SELECT 1 FROM public.posts WHERE media_review_required = true
  ) THEN
    RAISE EXCEPTION 'Resolve all staged photo posts before rollback';
  END IF;
END;
$rollback_guard$;

CREATE OR REPLACE FUNCTION community_private.community_can_upload_post(p_post_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path TO ''
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.posts p
    WHERE p.id = p_post_id
      AND p.status IN ('pending', 'published')
      AND p.author_id = (SELECT auth.uid())
  )
$function$;

CREATE OR REPLACE FUNCTION community_private.community_auto_publish_post()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  content text;
  verified boolean;
BEGIN
  IF TG_OP = 'UPDATE' THEN
    IF public.community_is_admin()
       AND NEW.status IS DISTINCT FROM OLD.status THEN
      RETURN NEW;
    END IF;
    IF OLD.status IN ('removed', 'rejected') THEN
      RETURN NEW;
    END IF;
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM auth.users u
    WHERE u.id = NEW.author_id AND u.email_confirmed_at IS NOT NULL
  ) INTO verified;
  content := lower(coalesce(NEW.title, '') || ' ' || coalesce(NEW.body, '') || ' ' || coalesce(NEW.city, ''));
  IF verified
     AND NEW.category IN ('free', 'sale', 'question')
     AND content !~ '(https?://|www[.]|[[:alnum:]._%+-]+@[[:alnum:].-]+[.][a-z]{2,}|[+]?[0-9][0-9 .()/-]{7,}[0-9])'
     AND content !~ '(telegram|whatsapp|crypto|bitcoin|usdt|casino|pariuri|credit rapid|împrumut rapid|pasaport fals|pașaport fals|arme de foc|droguri)' THEN
    NEW.status := 'published';
  ELSE
    NEW.status := 'pending';
  END IF;
  RETURN NEW;
END
$function$;

ALTER TABLE public.posts DROP COLUMN media_review_required;
*/
