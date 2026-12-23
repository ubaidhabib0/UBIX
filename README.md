# UBIX

**Live website:** [Visit UBIX Studio](https://ubix-studio.vercel.app/)

The public website for Unified Business Integration eXpress, founded by Ubaid Habib (Ubaid Ullah). It introduces the brand, DevGuard AI as a final-year project in development, future work, and founder and university details.

## Development

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run build` for a production build and `npm start` to serve it locally.

The website links to the separate DevGuard AI repositories. The application and its database are deployed separately from this site.

## Studio & Publishing

- `/` contains the Studio, service information, current projects, leadership and an inquiry form.
- `/publishing` is the article library. Readers can search and filter articles, expand articles, and copy permanent article links (`/publishing#article-slug`). Publish from /admin after configuration.
- Contact and publication proposal forms validate the fields and prepare an email draft addressed to UBIX or the selected member's confirmed email. They do not automatically send email, collect submissions in a database, or claim to do so. Configure an authenticated email or database service separately if direct submission is needed.

## Content studio

The /admin route checks the database before showing the sign-in form. Production uses the UBIX project URL and publishable key. Only the confirmed owner with a current session can publish. For a separate installation, follow these steps.

1. In a dedicated Supabase project, run database/ubix.sql once. Confirm that the owner email in ubix_editor matches your verified account. Keep email verification enabled. Invite the owner or provision the verified owner's password account privately in Supabase Auth, then disable public signups.
2. In the Vercel production project, set UBIX_SUPABASE_URL to the project URL and UBIX_SUPABASE_PUBLISHABLE_KEY to the publishable key. Never use a service-role or secret key. Redeploy once.
3. Sign in at /admin and test an edit. Publishing updates the database and appears on the next public page load. Changes are public, including member contact fields. Use HTTPS links for hosted portraits. All site visitors can read the catalog.
4. The first publish seeds the catalog from the bundled site data. The bundled content is also the fallback if storage becomes unavailable. The editor refuses to save if it cannot read the current revision. Keep backups of the catalog.

The editor holds its access token only in memory. Sign in again after a refresh or session expiry. Server-side access checks and database row policies restrict writes to the verified owner. No credentials belong in this repository.
