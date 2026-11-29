# Clover Green Power

Corporate website for Clover Green Power, an emerging Nigerian electric-mobility company.

The site is a Vite + React + TypeScript application, styled with Tailwind CSS and animated with Framer Motion. The earlier static pages live in `legacy/` and are not served.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run preview
```

## Contact form

The published address is ir@clovergreenpower.com. A valid form opens the visitor’s email app with that address. It does not store the enquiry or claim it was delivered. Telephone and a street address are not published.

## Partnerships

The partnerships page describes the relationships the company wants to build. It does not name manufacturers as partners, and it does not claim a signed agreement, distribution right or manufacturer authorisation. Named engagement targets stay in `src/content/site.ts` and are not rendered.

## Add a vehicle

Edit `src/content/vehicles.ts`. Add an object only after the specification has been read from the manufacturer’s own documentation.

- Put the photograph in `public/images/vehicles/`.
- If `specs` is not empty, set `source` to the manufacturer page the figures came from.
- Do not invent range, price, battery size, warranty, or a delivery date.

## Photographs

Files in `public/images/` are illustrative charging photographs. They are not Clover Green Power vehicles, facilities, or client fleets.

## Deploy

Build with `npm run build` and host the `dist` folder on any static host. Set the site origin in `public/sitemap.xml` and `public/robots.txt` if it is not `https://clovergreenpower.com`.
