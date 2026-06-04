# MVP Scope

## MVP Goal
Validate that Israeli women age 45-58 will:

1. Start the quiz
2. Complete the quiz
3. Submit email to see the full result
4. Click affiliate recommendations

## In Scope

### Product
- Hebrew landing page
- One 7-question quiz
- Four result profiles
- Email capture before the full result
- Affiliate recommendation blocks
- Educational disclaimers
- Affiliate disclosure

### Measurement
- GA4 or equivalent analytics
- UTM capture
- Core funnel events
- Simple reporting of completion and click rates

### Content
- Landing page copy
- Quiz copy
- Result copy
- One transactional result email

### Technical
- Static-first web implementation
- Client-side quiz logic
- Optional serverless endpoint for email submission
- Outbound affiliate links
- Mobile-first responsive UI

## Out of Scope

### Business
- Login
- Payments
- CRM
- Subscription billing
- Admin dashboard
- Membership
- Consultation booking
- Private label or white label launch

### Product
- Full recommendation engine
- Complex personalization engine
- User accounts
- Saved history
- Social sharing system
- Community features

### Marketing
- Large paid media program
- Multi-channel SEO content library
- Full 5-email nurture sequence
- Partner marketplace

### Data
- Custom data warehouse
- Advanced experimentation platform
- PII in analytics tools
- Free-text health history storage

## Phase 1 Decisions

### Email
Use email as the gate for the full result.
Show a short teaser immediately, then unlock the detailed report after capture.

### Nurture
Launch with one transactional result email only.
Defer the 5-email nurture sequence to Phase 2 unless the email platform is already trivial to configure.

### Storage
Use provider-first storage for leads.
Do not build a custom database unless quiz answer persistence becomes necessary for reporting or automation.

### Recommendations
Start with category-level recommendations.
Use a small number of curated product links per category, not a large catalog.

### Traffic
Launch with one primary acquisition channel and one secondary backup channel.
Do not spread the launch across many channels.

## Launch Criteria
The MVP can launch when:

- Landing page is live
- Quiz scoring is working
- Email capture is working
- Result pages are correct
- Affiliate links resolve
- Analytics events fire
- Disclosures are present

## Success Definition
The MVP is successful if it proves at least one of the following:

- Users complete the quiz at a meaningful rate
- Users opt in to email at a meaningful rate
- One profile produces stronger affiliate clicks than the others
- The funnel can acquire users at a cost below expected affiliate value

## Explicit Assumptions
- The first market is Hebrew-speaking women in Israel
- The public brand can remain a working title for now
- The funnel uses educational language, not medical advice
- Recommendations are curated manually for launch
- The first version does not need a custom database

