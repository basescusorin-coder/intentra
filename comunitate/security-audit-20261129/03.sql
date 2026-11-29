BEGIN;
REVOKE INSERT, UPDATE ON public.post_images FROM PUBLIC, anon, authenticated;
CREATE OR REPLACE FUNCTION public.community_guard_post_image() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $function$
DECLARE v_author uuid; v_status text; v_count integer; v_start timestamptz; v_prefix text;
BEGIN
 IF (SELECT auth.role()) IS DISTINCT FROM 'service_role' THEN RAISE EXCEPTION 'service_required' USING ERRCODE='42501'; END IF;
 SELECT author_id,status INTO v_author,v_status FROM public.posts WHERE id=new.post_id FOR UPDATE;
 IF NOT FOUND OR v_author IS NULL OR v_status NOT IN ('pending','published') THEN RAISE EXCEPTION 'post_image_not_allowed' USING ERRCODE='42501'; END IF;
 v_prefix := v_author::text || '/' || new.post_id::text || '/';
 IF left(new.object_path,length(v_prefix)) IS DISTINCT FROM v_prefix OR substring(new.object_path from length(v_prefix)+1) !~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}[.](jpg|png|webp)$' THEN RAISE EXCEPTION 'invalid_image_path' USING ERRCODE='42501'; END IF;
 IF NOT EXISTS (SELECT 1 FROM storage.objects WHERE bucket_id='community-images' AND name=new.object_path) THEN RAISE EXCEPTION 'image_object_missing' USING ERRCODE='42501'; END IF;
 SELECT count(*) INTO v_count FROM public.post_images WHERE post_id=new.post_id;
 IF v_count>=3 THEN RAISE EXCEPTION 'image_limit_exceeded' USING ERRCODE='22023'; END IF;
 IF EXISTS (SELECT 1 FROM public.post_images WHERE object_path=new.object_path) THEN RAISE EXCEPTION 'image_already_linked' USING ERRCODE='23505'; END IF;
 v_start := to_timestamp(floor(extract(epoch from now())/86400)*86400);
 DELETE FROM public.community_rate_limits WHERE user_id=v_author AND action='image_create' AND window_start < now()-interval '2 days';
 INSERT INTO public.community_rate_limits(user_id,action,window_start,request_count) VALUES(v_author,'image_create',v_start,1)
 ON CONFLICT(user_id,action,window_start) DO UPDATE SET request_count=public.community_rate_limits.request_count+1 RETURNING request_count INTO v_count;
 IF v_count>15 THEN RAISE EXCEPTION 'rate_limit_exceeded' USING ERRCODE='P0001'; END IF;
 RETURN new;
END;
$function$;
COMMIT;
