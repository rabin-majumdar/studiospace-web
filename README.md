# StudioSpace

**Peer-to-peer creative workspace and production studio sharing platform.**

Creators, filmmakers, photographers, podcasters and musicians can discover studios, check live availability and book hours. Studio owners can list their spaces and manage booking requests from one dashboard.

## Live Links

- Live Website: https://studiospace-web.vercel.app
- Client Repository: https://github.com/rabin-majumdar/studiospace-web
- Server Repository: https://github.com/rabin-majumdar/studiospace-api

## Features

- **Hero slider and featured studios:** a three-slide Swiper hero, six top-rated studios loaded from MongoDB, category cards that open the Explore page with the category pre-selected, plus "How booking works" and "Host guarantee" sections.
- **Explore Studios:** search by name or area, filter by category and price, sort (newest, top rated, price), and paginated results with skeleton loading and friendly empty states.
- **Studio details:** photo gallery carousel, amenities, host details, guest reviews and a sticky booking panel.
- **Booking with live availability:** a booking modal with date and hour pickers, a live price summary and a list of already-confirmed time slots. Overlapping requests are rejected by the server with a clear message.
- **Host dashboard:** hosts confirm, decline, complete or cancel booking requests, filter by status and track earnings from completed bookings.
- **Studio management:** add a studio with image upload (imgbb), amenity tags and read-only host details, then update or delete it from My Studio Listings with a confirmation dialog.
- **My Bookings:** status badges (Pending, Confirmed, Completed, Cancelled) and cancellation of pending requests.
- **Authentication:** email and password registration with live password rules (uppercase, lowercase, at least 6 characters) and Google sign-in through BetterAuth.
- **Light and dark theme:** one-click toggle that restyles the whole app and remembers the choice.
- **Polished UX:** Sonner toasts and custom modal dialogs everywhere (no browser alerts), a custom 404 page, an error page, branded loading states and a responsive layout for mobile, tablet and desktop.

## Challenges implemented

1. **JWT security with HTTP-only cookies.** After sign-in, the Express API issues a JWT in an HTTP-only cookie. `POST /api/studios`, `DELETE /api/studios/:id` and `POST /api/bookings` return `401 Unauthorized` without it.
2. **Double-booking prevention.** The API checks the requested time against confirmed bookings before saving or confirming, and rejects overlaps with a clear error message.
3. **Theme customization.** Light and dark themes with a toggle in the navbar.

## Tech stack

| Layer | Technology |
| --- | --- |
| Front end | Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Swiper |
| Authentication | BetterAuth (MongoDB adapter, Google provider), JWT cookie session for the API |
| Back end | Express, TypeScript, MongoDB (see the server repository) |
| Notifications and uploads | Sonner, imgbb |
| Hosting | Vercel (client and API), MongoDB Atlas |

## Examiner test credentials

Register these two accounts on the live site once, then use them to test every flow:

| Role | Email | Password |
| --- | --- | --- |
| Creator | `examiner@studiospace.dev` | `Studio2026` |
| Host | `host.examiner@studiospace.dev` | `Studio2026` |

Suggested walkthrough: log in as the Host and list a studio, log in as the Creator in a second browser and book it twice with overlapping hours, then confirm the first request from the Host dashboard and watch the second one get rejected.


## Run it locally

You need Node.js 20 or newer, a MongoDB database and the [server](https://github.com/your-username/your-server-repo) running on port 5000.

```bash
git clone https://github.com/your-username/your-client-repo.git
cd your-client-repo
npm install
cp .env.example .env.local   # then fill in the values
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | URL of the Express API, for example `http://localhost:5000` |
| `BETTER_AUTH_SECRET` | Random secret for BetterAuth |
| `BETTER_AUTH_URL` | Public URL of this app, for example `http://localhost:3000` |
| `MONGODB_URI` | MongoDB connection string (same database as the server) |
| `MONGODB_DB_NAME` | Database name |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth credentials |
| `IMGBB_API_KEY` | API key from imgbb.com for image uploads |

In Google Cloud Console, add `http://localhost:3000` as an authorized origin and `http://localhost:3000/api/auth/callback/google` as a redirect URI.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the code |

## Project structure

```
app/            App Router pages: (public), (auth), (private) and API routes
components/     ui (shadcn), layout, home, studio, booking, dashboard, auth
constants/      Categories, navigation, amenity suggestions
hooks/          useAuthUser (BetterAuth session + API cookie sync)
lib/            Auth, API client, validation and formatting helpers
types/          Shared TypeScript types
proxy.ts        Redirects guests away from private routes
```

Browser requests to the API go through a `/backend` rewrite in `next.config.ts`, so the API cookie is first-party and works across the Vercel and Render domains.