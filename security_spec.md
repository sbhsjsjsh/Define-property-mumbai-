# Firestore Security Specification — Define Property Mumbai

## Data Invariants
1. **PII Isolation (`inquiries`)**: Buyer contact details (`fullName`, `phone`, `email`, `message`) are strictly readable (`get`, `list`) and mutable (`update`, `delete`) only by verified administrators (`email_verified == true` and bootstrapped admin email or `/admins/{uid}`). Unauthenticated visitors may only `create` a strictly validated inquiry with `status == 'New'` and `createdAt == request.time`.
2. **SEO Integrity (`seo_pages`)**: Public visitors and Googlebot SSR routes may only read documents where `published == true`. Only verified admins may create, update, or delete SEO pages, and `data.slug` must strictly match the document ID `{slugId}`.
3. **Immutable Audit Timestamps**: `createdAt` is verified against `request.time` on creation and locked immutable (`incoming().createdAt == existing().createdAt`) on updates.
4. **Role Lock (`admins`)**: Client-side writes to `/admins/{userId}` are completely denied.

## Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated `list` on `/inquiries` (PII scraping attempt).
2. Signed-in non-admin `get` on `/inquiries/inq_1` (PII leak attempt).
3. Spoofed admin email with `email_verified: false` reading `/inquiries`.
4. Inquiry `create` with ghost shadow field `{ ..., isAdmin: true }`.
5. Inquiry `create` with forged `status: "Closed"` instead of `"New"`.
6. Inquiry `create` with client-forged `createdAt` timestamp != `request.time`.
7. Inquiry `create` with oversized 2KB `inquiryId` (ID poisoning).
8. Inquiry `create` with invalid phone format `"abc"`.
9. Non-admin `create` or `update` on `/seo_pages/hacked-slug`.
10. Admin `update` on `/inquiries/inq_1` mutating immutable `phone` or `createdAt` field.
11. Public `get` on `/seo_pages/draft-page` where `published == false`.
12. Any client `create` on `/admins/{uid}` (privilege escalation).
