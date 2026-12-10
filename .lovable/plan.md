# Sermons Page Reference Design

## Goal
Restyle the Sermons page to follow the attached message-library reference while retaining only confirmed church content.

## Scope
- Keep the existing page title, five numbered sermon placeholders, and church navigation/footer.
- Add an editorial banner using the existing worship photo, then a messages header, working search, and responsive sermon-card grid.
- Make each card clearly show that its title, speaker, Scripture reference, and recording are still pending; do not imply videos are available.
- Preserve the page’s metadata and brand tokens, and verify search plus desktop/mobile layout.

## Technical details
- Keep the change frontend-only and co-located with the Sermons route and shared stylesheet.
- Do not invent sermon details, filters, dates, or recordings.
