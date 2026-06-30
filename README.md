# Headquarter

Personal work OS — tasks, projects, notes. Built for [Rue](https://www.rue.xyz).

## Stack

- **React Router 8** — full-stack framework
- **Cloudflare Workers** — hosting & edge runtime
- **Base UI** (via shadcn/ui) — accessible components
- **Tailwind CSS 4** — styling
- **D1 / R2** — planned for data layer (next phase)

## Theme

Dark UI aligned with [rue.xyz](https://www.rue.xyz): `#141414` background, `#ffffff` text, `#a3a3a3` muted, `#2f333d` borders.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Deploy

Connect this repo to **Cloudflare Workers Builds** (GitHub → Cloudflare):

```bash
npm run deploy
```

## Structure

```
app/
├── components/     # UI + layout
├── lib/            # Data & utilities
└── routes/         # Pages (dashboard, tasks, projects, notes)
workers/
└── app.ts          # Cloudflare Worker entry
```

## License

Private — Rue S.r.l.
