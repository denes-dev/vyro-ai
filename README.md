# VYRO AI — starter project

A German-first Next.js starter for an AI advertising studio. Includes a responsive creative dashboard, product URL / image input, UGC vs. product-ad selection, language and aspect-ratio controls, and a server-side API integration point.

## Run locally

Requirements: Node.js 20+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Important: video generation is not connected yet

This project is a working frontend prototype and backend scaffold, **not yet a production AI video generator**. The API route at `app/api/generate/route.ts` validates the submitted source and intentionally returns a setup message until a video provider is integrated.

To enable real generation, choose a video-generation provider and implement its server-side workflow in that route:

1. Securely store provider credentials in environment variables (never in client code).
2. Extract permitted product details from the supplied URL or upload the image to the provider.
3. Submit a generation job for the selected creative style, language, and aspect ratio.
4. Persist and poll the provider job ID; handle retries, failures, and timeouts.
5. Store the finished MP4 securely and return a time-limited download URL.
6. Add authentication, user/project storage, billing/credits, moderation, rate limits, and terms/privacy before public launch.

Set `VIDEO_PROVIDER_API_KEY` only after choosing a provider; the current route does not yet call a provider even if the variable is present.

## Current capabilities

- Responsive dashboard UI
- Switch between product URL and image upload
- Image preview in browser
- Choose UGC or product-ad concept
- Choose language and aspect ratio
- Submit form to `/api/generate`
- Honest setup/error state until a provider adapter is implemented

## Suggested next milestones

1. Select the video model/provider and voice provider.
2. Implement product-page ingestion and video job lifecycle.
3. Add auth + database + project library.
4. Add credit-based plans and Stripe billing.
5. Deploy to a hosting provider and configure storage/secrets.
