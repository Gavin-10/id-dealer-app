# 005. Contact and Support

Status: draft
Depends on: 001-overview, 002-architecture-and-api, 003-authentication-and-profile

## Context

Dealers need a direct channel inside the portal to submit sales or support messages to Imagine Displays and find company contact details. The `/contact-us` route pre-fills the authenticated user's name and email, submits inquiries to `/api/extauth/dealer-form`, provides one-click copying of the support email address, lists appointment location and phone details, and links to Imagine Displays' social media profiles.

## Goals

- Allow dealers to submit inquiries with pre-filled name and email directly to Imagine Displays.
- Provide clear confirmation feedback via `SubmissionDialog` upon submission.
- Display accurate company contact information (email, physical address, phone number, and social channels).

## Non-goals

- Real-time live chat or ticket thread history inside the portal.

## Requirements

1. **CNT-01 (Pre-filled Contact Form):** `src/routes/contact-us/+page.server.ts` must pass `locals.user` to the page so `Name` and `Email` fields in `src/routes/contact-us/+page.svelte` default to `data.user?.name` and `data.user?.email`, alongside a `Message` textarea.
2. **CNT-02 (Inquiry Submission):** Submitting the contact form must send a `POST` request with JSON `{ name, email, message }` to `/api/extauth/dealer-form`, reset the form via progressive enhancement (`use:enhance`), and open `SubmissionDialog` indicating success or failure.
3. **CNT-03 (Direct Contact & Copy Email):** The page must display:
   - General inquiries email `info@imagine-displays.com` with a button that copies the address to `navigator.clipboard`;
   - Appointment address (`375 Winkler Drive, Ste A`, `Alpharetta, GA 30004`) and phone number (`(404) 720-2878`);
   - Social media cards for Facebook, LinkedIn, and Instagram (`@imagine-displays`).

## Done when

- Submitting the contact form posts `{ name, email, message }` to `/api/extauth/dealer-form` and displays `SubmissionDialog` with the result.
- Clicking `info@imagine-displays.com` copies the email address to the user's clipboard.

## Open questions

- In `src/routes/contact-us/+page.svelte` line 37, `data.user = result.data ?? null` overwrites `data.user` with `null` after form submission because the default action returns `undefined`; confirm whether `data.user` should be preserved on form reset so `Name` and `Email` remain pre-filled.
