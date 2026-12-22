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
- `/publishing` is the article library. Readers can search and filter articles, expand articles, and copy permanent article links (`/publishing#article-slug`). To publish a new article, add an item in `app/content.js` and redeploy.
- Contact and publication proposal forms validate the fields and prepare an email draft addressed to UBIX or the selected member's confirmed email. They do not automatically send email, collect submissions in a database, or claim to do so. Configure an authenticated email or database service separately if direct submission is needed.

## Update leadership profiles

The team list is in `app/content.js`. Preserve the IDs, add verified public `email`, `portfolio`, and `linkedin` values, and add approved member portraits to `public/` (e.g. `public/ubaidurrehman.webp`). Set that member's `photo` to `/ubaidurrehman.webp`; the website will replace the explicitly labelled fictional demo portrait automatically. The COO and CMO's direct contact information is left null until they provide it. Contact requests are routed through the established UBIX email address, not invented member addresses.

Make these updates through a reviewed GitHub commit (only authorized repository contributors can publish changes). The site deliberately does not expose unauthenticated public profile editing or a fake publishing account system.
