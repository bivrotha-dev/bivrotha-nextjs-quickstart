# Bivrotha Next.js quickstart

A Next.js App Router app that records consented page views with the Bivrotha browser SDK and server events with the Node SDK.

## What it shows

1. **Consent first.** The SDK is fail-closed: nothing is stored or sent until the banner's choice grants a purpose (`app/consent.ts` is the consent gate, `app/providers.tsx` hands it to `BivrothaNext` from `@bivrotha/next/client`).
2. **Page views and events.** `BivrothaNext` sends a `page_view` on load and on every client navigation; `app/demo.tsx` tracks `cta_clicked` with `useTrack()`.
3. **Server events.** `app/api/signup/route.ts` uses `nextRequest` from `@bivrotha/node/middleware`: the visitor's consent and anonymous id come from the `bvr_consent` and `bvr_aid` cookies the browser SDK writes (`storage: "cookie"`, `consentCookie: true`), so nothing is sent for a visitor who did not agree.
4. **A personalised server component.** `app/page.tsx` reads the visitor's cookies with `@bivrotha/next/server` and calls `features()` from `@bivrotha/node`; it shows a different heading for a visitor with a fashion interest.

## Run

```sh
cp .env.example .env.local   # fill in your property key, id and secret
npm install
npm run dev                  # http://localhost:3000
```

## Environment

| Variable | Where | Meaning |
| --- | --- | --- |
| `NEXT_PUBLIC_BIVROTHA_PROPERTY_KEY` | browser | Public property key (`bvp_...`); a `bvk_` secret here is refused by the SDK |
| `BIVROTHA_PROPERTY_ID` | server | Property id |
| `BIVROTHA_API_KEY` | server | Property secret (`bvk_...`, keep private) |
| `BIVROTHA_TEST` | server | `1` marks every server call as a test call (CI sets it) |

## Lint

`eslint.config.mjs` enables [`@bivrotha/eslint-plugin`](https://bivrotha.com/docs/lint) with the tracking plan in `schemas/`: unknown events, secrets in client components and personal data in event properties are reported. Install it with `npm i -D eslint @typescript-eslint/parser @bivrotha/eslint-plugin` and run `npx eslint app`.
