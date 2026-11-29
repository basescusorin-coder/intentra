# Unapplied security audit — owner approval required
Never run automatically. DEV first after separate approval. Verify target ACLs, trigger attachment, Storage policies, backup and deployed Edge versions. Repository snapshots do not prove live deployment.

## Forward order: 02 → 01 + Edge → 03
1. 02: restrict views to SELECT; verify anonymous/authenticated feed and profile reads and denied writes.
2. Deploy corrected delete-community-post Edge BEFORE 01, verify ownership and service-role deletion, drain old invocations, then apply 01. Old Edge after 01 can remove Storage objects before its database DELETE fails. New Edge before 01 is compatible in principle; direct client deletion remains possible until 01. Account deletion uses admin auth cascade; test it separately.
3. Coordinate 03 with corrected community-image-upload Edge. Old trigger expects authenticated UID and flat JPEG paths; new Edge uses service role and nested paths. Neither mixed version is guaranteed compatible. Pause photo writes and drain in-flight requests during this transition; keep feed reads available. Apply 03, deploy corrected upload, verify then resume. Do not claim zero downtime. A bridge trigger accepting both formats would preserve the old attack surface and needs separate design/testing.
4. Verify anonymous signed URLs for legacy and nested paths, owner access, denied foreign/private access, all formats, published/pending posts, fourth image, rate limit, failed upload cleanup and concurrent deletion/upload. Check bucket MIME types. No automatic migration of existing object paths.

## Rollback: 03 → 01 + Edge → 02
Pause affected writes and drain requests before reverting 03 and restoring old upload Edge together. Existing nested objects must remain readable; do not rename/delete them. Old trigger rejects published posts and non-JPEG paths; rollback may reduce functionality. Revert 01 before restoring old delete Edge; keep corrected delete Edge if possible. Revert 02 only if required. Reverts restore historical privileges, not deleted data; compare exact ACLs first. Never run revert files as forward migrations.

## Remaining risks / gates
Storage and SQL are not runtime validated. Storage deletion and database deletion are separate operations; failure or concurrent upload can leave missing/orphaned objects. A durable cleanup/reconciliation design and concurrency tests are needed. Check all direct mutation paths and moderator MFA before release. Verify MASTER BACKUP and restore rehearsal. No DEV/PROD changes authorized by this document.
