# Phase 2: Public Church Pages

## Goal
Extend the Phase 1 homepage into a small, connected church website while preserving its current visual identity and keeping the project frontend-only.

## Pages and navigation
- Add separate pages for About, Beliefs, Ministries, Events, Sermons, Give, Plan Your Visit, and Contact.
- Extract the existing header and footer into shared site elements, then use them consistently across the homepage and new pages.
- Update navigation and homepage calls to action so they lead to the relevant pages; retain in-page anchors only for sections within a page.
- Keep the existing three ministry themes and church photography, with clear placeholders where confirmed details are unavailable.

## Content boundaries
- Do not add a backend, payment flow, or forms that imply messages are being delivered.
- Keep service times, full address, contact details, leadership, official doctrine, event listings, sermon recordings, and giving channels clearly marked as unconfirmed when not supplied.
- Use useful empty states for events and sermons rather than inventing listings or working media.

## Visual and technical approach
- Reuse the homepage’s brand styles, logo, photography, responsive navigation, and accessible controls.
- Use TanStack file routes and each page’s own title, description, Open Graph title/description, and type metadata.
- Keep the homepage’s existing sections and content intact apart from links that need to point to the new pages.

## Verification
- Check every new URL and shared navigation on desktop and mobile.
- Confirm no links lead to missing pages, no unconfirmed church facts are presented as true, and the preview has no build or runtime errors.