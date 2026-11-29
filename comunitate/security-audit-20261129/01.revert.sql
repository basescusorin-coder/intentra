BEGIN;
DROP POLICY post_images_owner_delete ON public.post_images;
CREATE POLICY post_images_owner_delete ON public.post_images FOR DELETE TO authenticated USING (community_private.community_can_access_post(post_id));
GRANT DELETE ON public.post_images, public.posts TO authenticated;
COMMIT;