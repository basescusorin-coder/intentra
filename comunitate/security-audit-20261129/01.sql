BEGIN;
DROP POLICY post_images_owner_delete ON public.post_images;
CREATE POLICY post_images_owner_delete ON public.post_images FOR DELETE TO authenticated USING (EXISTS (SELECT 1 FROM public.posts p WHERE p.id=post_id AND p.author_id=(SELECT auth.uid())));
REVOKE DELETE ON public.post_images FROM PUBLIC, anon, authenticated;
-- Prevent direct parent deletion cascading to photo metadata.
REVOKE DELETE ON public.posts FROM PUBLIC, anon, authenticated;
COMMIT;