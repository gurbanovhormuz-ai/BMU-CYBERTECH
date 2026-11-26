# Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **PII Isolation**: Student registrations (`fullName`, `whatsappNumber`, `universityMajor`, `motivation`) must NEVER be readable (`get` or `list`) by unauthenticated visitors or non-admin users.
2. **Registration Creation Integrity**: Any public submission to `/registrations/{registrationId}` MUST enforce `status == 'pending'`, `createdAt == request.time`, valid `+994` WhatsApp formatting, valid enum choices for `course` and `interestArea`, and zero extra/shadow keys.
3. **Immutable Audit Trail**: During admin updates to `/registrations/{registrationId}`, `createdAt`, `fullName`, `whatsappNumber`, `course`, `interestArea`, `universityMajor`, and `motivation` remain unchanged; only `status` (`'pending'` -> `'invited'` or `'pending'`) may mutate.
4. **Settings Protection**: `/settings/community` (containing `whatsappGroupLink`) is readable and writable exclusively by verified administrators, and the URL must match a valid `https://chat.whatsapp.com/...` or `https://wa.me/...` origin.
5. **Email Spoofing Guard**: Any email-based admin check MUST require `request.auth.token.email_verified == true`.

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Pre-Invited Status Spoof**: `create /registrations/reg1` with `{ ..., status: "invited", createdAt: request.time }`.
2. **Shadow Field Injection**: `create /registrations/reg2` with `{ ..., isAdmin: true, status: "pending" }`.
3. **Client-Forged Timestamp**: `create /registrations/reg3` with `createdAt` set to a past client `Timestamp` instead of server `request.time`.
4. **Invalid Phone Format**: `create /registrations/reg4` with `whatsappNumber: "12345"` (missing `+994` prefix).
5. **Resource Exhaustion / 1MB String**: `create /registrations/reg5` with `motivation` length > 500 characters or `registrationId` > 128 characters.
6. **Invalid Course Enum**: `create /registrations/reg6` with `course: "PhD"`.
7. **Unauthenticated PII Read**: `get /registrations/reg1` or `list /registrations` with `auth == null`.
8. **Non-Admin Authenticated PII Read**: `list /registrations` signed in as `student@example.com` (not admin).
9. **Unverified Admin Email Spoof**: `list /registrations` with `email: "gurbanovhormuz@gmail.com"` and `email_verified: false`.
10. **Registration Field Tampering on Update**: Admin or user attempting `update /registrations/reg1` changing `whatsappNumber` or `createdAt`.
11. **Phishing Link Injection into Settings**: Writing `whatsappGroupLink: "http://evil-phish.com/login"` to `/settings/community`.
12. **Public Settings Scraping**: `get /settings/community` with `auth == null`.
