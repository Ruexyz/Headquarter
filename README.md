# Welcome to React Router!

A modern, production-ready template for building full-stack React applications using React Router on Cloudflare Workers.

## Features

- Server-side rendering
- Hot Module Replacement (HMR)
- Asset bundling and optimization
- Data loading and mutations
- TypeScript by default
- Tailwind CSS for styling
- [React Router docs](https://reactrouter.com/)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Your application will be available at [http://localhost:5173](http://localhost:5173).

## Previewing the Production Build

```bash
npm run preview
```

## Building for Production

```bash
npm run build
```

## Deployment

```bash
npm run deploy
```

To deploy a preview URL:

```sh
npx wrangler versions upload
```

Then promote a version to production:

```sh
npx wrangler versions deploy
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience.

---

Built with React Router on Cloudflare Workers.
