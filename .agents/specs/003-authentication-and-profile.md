# 003. Authentication and Dealer Profile

Status: draft
Depends on: 001-overview, 002-architecture-and-api

## Context

Access to the Imagine Displays Dealer Portal is restricted to authenticated users. Authentication uses `better-auth/svelte` configured against `${PUBLIC_FRONTEND_URL}/api/auth` with included credentials. Once signed in, dealers land on the home dashboard (`/`) where they view their assigned dealer tier, order counts, and business profile details, edit their account information, change their password, or request a tier change.

## Goals

- Enforce session authentication across all portal routes and populate `event.locals.user` and `event.locals.session`.
- Enable dealers to sign in with email and password, request a magic link password reset on `/forgot-password`, set a new password on `/set-password`, sign out, and change their password while revoking other active sessions.
- Allow dealers to view and update their business profile details and submit dealer tier change requests on the home dashboard.

## Non-goals

- Self-service user registration (accounts are provisioned externally via the ATC system).
- Immediate self-approval of dealer tier changes; submitting a tier request sends a request to `/api/extauth/request-tier` for administrative review.

## Requirements

1. **AUTH-01 (Session Hook & Route Guard):** `src/hooks.server.ts` must resolve the current session via `authClient.getSession` using the incoming request's `cookie` and `origin` headers on every non-`/api` request, store `user` and `session` on `event.locals`, redirect unauthenticated requests outside `/login` and `/forgot-password` to `/login` (`302`), and redirect authenticated requests on `/login` or `/forgot-password` to `/` (`302`).
2. **AUTH-02 (Email & Password Login):** `src/routes/login/+page.svelte` must validate required `email` and `password` fields, invoke `authClient.signIn.email` with `rememberMe: false` and `callbackURL: '/'`, display loading and error feedback on failure, navigate to `/` on success, and include a left-justified `Forgot Password?` link to `/forgot-password` (`text-white hover:text-(--site-blue)`).
3. **AUTH-03 (Sign Out):** Clicking `Log Out` in desktop or mobile navigation must call `authClient.signOut({})` and navigate the user to `/login`.
4. **AUTH-04 (Change Password):** `src/routes/change-password/+page.svelte` must require `old_password`, `new_password`, and `new_password_confirm`, verify that the new password and confirmation match before submission, call `authClient.changePassword` with `revokeOtherSessions: true`, and navigate to `/` upon completion.
5. **AUTH-05 (Dealer Profile Dashboard):** `src/routes/+page.svelte` must display the authenticated dealer's current tier (`<tier> Dealer`), `Name`, `Business Name`, `DBA`, parsed 4-part address (`Street`, `City, State`, `Zip Code`), and summary counts for `Total Orders`, `Active Orders`, and `Pending Orders`.
6. **AUTH-06 (Profile Editing):** Clicking `Edit Account` on `/` must switch the profile card into an inline form (`?/updateInfo`) with required inputs for `Name`, `Business Name`, `Street Address`, `City`, `State` (50 US state abbreviations), and `Zip Code`, plus optional `DBA` and a link to `/change-password`. Submitting the form must `POST` JSON `{ name, businessName, dba, address: "street,city,state,zip" }` to `/api/extauth/update-user`, update the displayed profile data on success, and show `SubmissionDialog`.
7. **AUTH-07 (Tier Change Request):** Clicking `Change Tier` on `/` must open a modal (`AlertDialog`) allowing the dealer to select from `tier1` (Tier 1), `tier2` (Tier 2), `tier3` (Tier 3), or `preferred` (Preferred Tier) and submit (`?/updateTier`) a `POST` request with `{ tier }` to `/api/extauth/request-tier`, followed by a confirmation dialog (`SubmissionDialog`).
8. **AUTH-08 (Forgot Password Request):** `src/routes/forgot-password/+page.svelte` must render in the same glassmorphic style as `/login`, require an `email` input, and invoke `authClient.signIn.magicLink({ email, callbackURL: '/set-password' })` to email the user a reset link that establishes a session and redirects to `/set-password`.
9. **AUTH-09 (Set Password):** `src/routes/set-password/+page.svelte` (protected route) must render in the same glassmorphic style as `/login` and `/change-password` with `new_password` (`New Password`) and `new_password_confirm` (`Confirm Password`) fields, verify both fields match, send `POST /api/extauth/set-password` with `{ newPassword }`, where the backend API calls `auth.api.setPassword`, and navigate to `/` on success.

## Done when

- Unauthenticated users cannot access any page other than `/login`, and authenticated users are redirected away from `/login`.
- Signing in, signing out, changing password, editing business profile info, and requesting a tier change all complete and display appropriate feedback dialogs.
- Unit and component tests verify login form validation, profile display/edit toggle, and tier request submission.

## Open questions

- In `src/lib/model/profile.ts`, `Profile` defines `businessInfo: BusinessInfo`, whereas `src/routes/+page.svelte` reads `data.user?.business`, `data.user?.dba`, and comma-separated `data.user?.address` directly from `locals.user`; confirm whether `src/lib/model/profile.ts` should be aligned with the `locals.user` payload returned by `better-auth`.
