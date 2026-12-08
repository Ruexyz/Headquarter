# Headquarter

Personal work OS su **React Router 8** + **Cloudflare Workers**, con Google login e ruoli `owner` / `admin`.

## Auth

- Login solo con **Google OAuth**
- Accesso consentito soltanto agli utenti in D1
- Seed owner: `matteoriffeser@gmail.com`
- Solo gli **owner** possono invitare/rimuovere altri owner o admin

## Palette

UI allineata a **Claude.ai**: Ivory `#FAF9F5`, Ink `#141413`, Clay `#D97757`.

## Setup

```bash
npm install
cp .dev.vars.example .dev.vars
# Compila GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, SESSION_SECRET
npx wrangler d1 migrations apply headquarter --local
npm run dev
```

Apri [http://localhost:5173](http://localhost:5173).

Redirect OAuth locale: `http://localhost:5173/auth/callback`

In locale, con `AUTH_DEV_LOGIN=1`, è disponibile `/auth/dev` per entrare come owner seed senza Google.

## Deploy

1. Crea un D1 reale e aggiorna `database_id` in `wrangler.json`
2. Applica migration: `npx wrangler d1 migrations apply headquarter --remote`
3. Imposta i secret: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `SESSION_SECRET`
4. `npm run deploy`

## Struttura

```
app/
├── lib/            # auth, sessioni, utenti, ruoli
├── routes/         # home, login, admin, OAuth callbacks
migrations/         # schema D1 + seed owner
workers/
└── app.ts          # entry Cloudflare Worker
```
