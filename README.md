# Dream State Tattoos

A modern, luminous single-page website for Dream State Tattoos, built with Next.js App Router, TypeScript, and CSS.

## Features

- Responsive frosted-glass navigation with working mobile menu
- Cloud-filled hero using the supplied assets in `public/`
- Dream State Experience offer section
- Portfolio gallery with existing tattoo images
- Artist/about section using `jess-peace.png`
- Accessible FAQ accordion
- Validated booking request form that opens a prepared email via `mailto:`
- Reduced-motion support and semantic, deployment-ready markup

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 to view the site.

## Production Build

```bash
npm run build
npm run start
```

## Booking Email Configuration

The booking form intentionally does not invent a booking service or contact address. To make the mailto request target a real inbox, set this environment variable in Vercel or your local `.env.local` file:

```bash
NEXT_PUBLIC_BOOKING_EMAIL=booking@example.com
```

If the variable is omitted, the form still validates and opens a prepared email without a recipient, while the page displays a clear configuration note.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel.
3. Use the default Next.js framework settings.
4. Add `NEXT_PUBLIC_BOOKING_EMAIL` if a booking recipient is available.
5. Deploy.
