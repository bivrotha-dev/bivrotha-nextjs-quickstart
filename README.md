# Bivrotha Next.js quickstart

A Next.js App Router app that records consented page views with the Bivrotha browser SDK and server events with the Node SDK.

## What it shows

1. **Consent first.** The SDK is fail-closed: nothing is stored or sent until the banner's choice is `granted` (`app/consent.ts` is the consent gate).
2. **Track.** `page_view` from the browser (`app/page.tsx`), `signed_up` from the server (`app/api/signup/route.ts`).
3. **Identify.** `identify({ accountId })` in the browser, and `identify` with the email on the server (the edge tokenises it).

The Node SDK has no consent gate of its own, so the API route checks the consent the page sends along.

## Run

```sh
cp .env.example .env.local   # fill in your property key, id and secret
npm install
npm run dev                  # http://localhost:3000
```

## Environment

| Variable | Where | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_BIVROTHA_PROPERTY_KEY` | browser | Public property key |
| `BIVROTHA_BASE_URL` | server | Edge URL, default `https://edge.bivrotha.net` |
| `BIVROTHA_PROPERTY_ID` | server | Property id |
| `BIVROTHA_API_KEY` | server | Property secret (keep private) |

The SDKs are not on npm yet, so `package.json` installs them from GitHub (`github:bivrotha/bivrotha-js`, `github:bivrotha/bivrotha-node`). Switch to `^0.1.0` once published. `bivrotha-sdk.d.ts` holds types for the browser SDK until it ships its own.
