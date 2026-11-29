BEGIN;
CREATE OR REPLACE FUNCTION public.community_guard_post_image() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $function$
DECLARE v_author uuid; v_status text; v_count integer;
BEGIN
 SELECT author_id,status INTO v_author,v_status FROM public.posts WHERE id=new.post_id FOR UPDATE;
 IF NOT FOUND OR v_author IS DISTINCT FROM (SELECT auth.uid()) OR v_status NOT IN ('pending','published') THEN RAISE EXCEPTION 'post_image_not_allowed' USING ERRCODE='42501'; END IF;
 IF new.object_path !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$' THEN RAISE EXCEPTION 'invalid_image_path' USING ERRCODE='42501'; END IF;
 IF NOT EXISTS (SELECT 1 FROM storage.objects WHERE bucket_id='community-images' AND name=new.object_path) THEN RAISE EXCEPTION 'image_object_missing' USING ERRCODE='42501'; END IF;
 SELECT count(*) INTO v_count FROM public.post_images WHERE post_id=new.post_id;
 IF v_count>=3 THEN RAISE EXCEPTION 'image_limit_exceeded' USING ERRCODE='22023'; END IF;
 PERFORM public.community_consume_limit('image_create',15,interval '1 day');
 RETURN new;
END $function$;
COMMIT;