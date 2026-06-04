# Deployment Plan

## Objective
Deploy a simple public MVP quickly and cheaply.

## Recommended Hosting
Vercel or equivalent static/serverless hosting.

## Environments
- Local development
- Preview deployment
- Production deployment

## Required Environment Variables
Only if integrations are used:

- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_META_PIXEL_ID`
- `NEXT_PUBLIC_TIKTOK_PIXEL_ID`
- `EMAIL_PROVIDER_API_KEY`
- `EMAIL_PROVIDER_LIST_ID`

## Deployment Steps
1. Build landing page and quiz locally
2. Configure email provider
3. Configure analytics IDs
4. Deploy preview
5. Test funnel end to end on mobile
6. Verify events in analytics
7. Verify email capture
8. Verify affiliate links
9. Publish production

## Pre-Launch Checklist
- Privacy page exists
- Affiliate disclosure exists
- Educational disclaimer appears on result pages
- All affiliate links open correctly
- Quiz result logic works
- Email capture works
- GA4 receives events
- Mobile layout is usable

## Rollback
Keep the previous deployment available. If email capture or quiz is broken, roll back immediately and fix in preview.

