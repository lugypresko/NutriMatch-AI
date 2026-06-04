# Technical Architecture

## Objective
Build the simplest deployable validation funnel: landing page, quiz, email capture, result pages, affiliate links, and analytics.

## Architecture Principles
- Mobile-first
- SEO-friendly
- Fast-loading
- Low-cost
- No authentication
- No payments
- No admin dashboard
- Deployable by one founder

## Recommended MVP Stack
Use a static-first web app with light server functionality.

Good default:
- Next.js or another simple React framework
- Static landing and result pages
- Client-side quiz logic
- Serverless endpoint for email capture if needed
- GA4/pixel scripts
- Email provider integration

## Data Flow
1. User lands on page
2. User starts quiz
3. Quiz answers are held client-side during session
4. Result profile is computed
5. Email is submitted to email provider or database
6. Result page is shown
7. Affiliate clicks are tracked as outbound events

## Storage Options
MVP acceptable options:

- Email provider only: simplest
- Airtable: simple lead table and manual review
- Supabase: better if future product needs structured data

Recommended default:
Start with email provider + analytics. Add database only if quiz answer storage is required.

## Pages
- `/`
- `/quiz`
- `/results/[profile]`
- `/privacy`
- `/affiliate-disclosure`

## Integrations
- GA4
- Meta Pixel optional
- TikTok Pixel optional
- Email provider
- iHerb affiliate links

## Security and Privacy
- Do not store unnecessary health data
- Do not send PII to analytics
- Include privacy and affiliate disclosures
- Use HTTPS deployment
- Validate email server-side if using an API endpoint

## Performance
- Keep JavaScript small
- Avoid heavy animation
- Optimize images
- Load analytics responsibly
- Result pages should render quickly on mobile

