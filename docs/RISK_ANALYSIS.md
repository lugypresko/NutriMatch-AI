# Risk Analysis

## Scope
This review covers the generated documentation set under `/docs` and identifies contradictions, missing assumptions, missing business decisions, and the highest-risk assumptions before implementation.

## 1. Contradictions

### 1.1 Email capture is both optional and required
Files:
- [USER_JOURNEY.md](/c:/Users/longy/itay-workspace/iherb/docs/USER_JOURNEY.md)
- [EMAIL_CAPTURE_FLOW.md](/c:/Users/longy/itay-workspace/iherb/docs/EMAIL_CAPTURE_FLOW.md)
- [FUNNEL_SPEC.md](/c:/Users/longy/itay-workspace/iherb/docs/FUNNEL_SPEC.md)
- [SUCCESS_METRICS.md](/c:/Users/longy/itay-workspace/iherb/docs/SUCCESS_METRICS.md)

Conflict:
- `USER_JOURNEY.md` says email should be optional if needed for trust.
- The funnel, capture flow, and success metrics treat email opt-in as a required validation step.

Why it matters:
- This changes the conversion model, UX, and measurement plan.
- If email is optional, the funnel must support two result paths.
- If email is required, the opt-in drop-off becomes part of the core business risk.

Recommended resolution:
- Make email required for the full result, but show a short teaser result before capture.

### 1.2 Result gating is unclear
Files:
- [PRODUCT_SPEC.md](/c:/Users/longy/itay-workspace/iherb/docs/PRODUCT_SPEC.md)
- [EMAIL_CAPTURE_FLOW.md](/c:/Users/longy/itay-workspace/iherb/docs/EMAIL_CAPTURE_FLOW.md)
- [USER_JOURNEY.md](/c:/Users/longy/itay-workspace/iherb/docs/USER_JOURNEY.md)

Conflict:
- `PRODUCT_SPEC.md` says the quiz returns a personalized health profile.
- `EMAIL_CAPTURE_FLOW.md` says email is captured before the expanded result.
- `USER_JOURNEY.md` implies the profile exists before email, but the full report comes after.

Why it matters:
- The scope of what the user sees before email is not defined.
- This affects perceived value, conversion rate, and copy structure.

Recommended resolution:
- Define a teaser result that appears immediately, with the full report unlocked after email capture.

### 1.3 Email nurture is both Phase 1 and Phase 2
Files:
- [PRODUCT_SPEC.md](/c:/Users/longy/itay-workspace/iherb/docs/PRODUCT_SPEC.md)
- [CONTENT_STRUCTURE.md](/c:/Users/longy/itay-workspace/iherb/docs/CONTENT_STRUCTURE.md)
- [ROADMAP.md](/c:/Users/longy/itay-workspace/iherb/docs/ROADMAP.md)

Conflict:
- `PRODUCT_SPEC.md` includes email nurture in the MVP scope.
- `CONTENT_STRUCTURE.md` lists a five-email nurture sequence as an MVP content asset.
- `ROADMAP.md` places the five-email nurture in Phase 2.

Why it matters:
- This changes launch scope and sequencing.
- It also affects whether email automation is a launch blocker or a later optimization.

Recommended resolution:
- Treat one transactional result email as Phase 1 and the full nurture sequence as Phase 2.

### 1.4 The audience is bounded at 45-58, but the quiz allows 60+
Files:
- [PRODUCT_SPEC.md](/c:/Users/longy/itay-workspace/iherb/docs/PRODUCT_SPEC.md)
- [QUIZ_LOGIC.md](/c:/Users/longy/itay-workspace/iherb/docs/QUIZ_LOGIC.md)
- [PERSONAS.md](/c:/Users/longy/itay-workspace/iherb/docs/PERSONAS.md)

Conflict:
- The core target is consistently defined as women age 45-58.
- `QUIZ_LOGIC.md` includes a 60+ age bucket and says not to exclude users.

Why it matters:
- This changes positioning, copy, and which users are considered valid test traffic.

Recommended resolution:
- Keep 60+ as an allowed responder, but define the validated ICP and the primary copy as 45-58.

### 1.5 The system is "database optional" and also defines a database
Files:
- [TECH_ARCHITECTURE.md](/c:/Users/longy/itay-workspace/iherb/docs/TECH_ARCHITECTURE.md)
- [DATABASE_SCHEMA.md](/c:/Users/longy/itay-workspace/iherb/docs/DATABASE_SCHEMA.md)
- [TASKS.md](/c:/Users/longy/itay-workspace/iherb/docs/TASKS.md)

Conflict:
- `TECH_ARCHITECTURE.md` says start with email provider + analytics and add a database only if required.
- `DATABASE_SCHEMA.md` defines three production tables plus experiments.
- `TASKS.md` allows either storing the lead or sending it to a provider.

Why it matters:
- This changes implementation effort, data retention, and privacy scope.

Recommended resolution:
- Use provider-first storage for Phase 1 and postpone custom tables unless answer storage is truly needed.

### 1.6 Brand naming is fixed and unresolved
Files:
- [PRODUCT_SPEC.md](/c:/Users/longy/itay-workspace/iherb/docs/PRODUCT_SPEC.md)
- [WIREFRAMES.md](/c:/Users/longy/itay-workspace/iherb/docs/WIREFRAMES.md)

Conflict:
- `PRODUCT_SPEC.md` names the product `The Menopause Myth`.
- `WIREFRAMES.md` says the logo/name is `The Menopause Myth or Hebrew brand name when decided`.

Why it matters:
- This affects the landing page header, SEO, and shareability.

Recommended resolution:
- Keep the English working name in planning, but decide whether the public launch brand is English or Hebrew before implementation.

## 2. Missing Assumptions

### 2.1 Which result is shown before email?
Missing from:
- [PRODUCT_SPEC.md](/c:/Users/longy/itay-workspace/iherb/docs/PRODUCT_SPEC.md)
- [EMAIL_CAPTURE_FLOW.md](/c:/Users/longy/itay-workspace/iherb/docs/EMAIL_CAPTURE_FLOW.md)

Need to define:
- What the user sees immediately after the quiz
- What is withheld until email submission
- Whether a teaser score or partial profile is enough to drive opt-in

### 2.2 Which email provider is used?
Missing from:
- [TECH_ARCHITECTURE.md](/c:/Users/longy/itay-workspace/iherb/docs/TECH_ARCHITECTURE.md)
- [DEPLOYMENT_PLAN.md](/c:/Users/longy/itay-workspace/iherb/docs/DEPLOYMENT_PLAN.md)

Need to define:
- Brevo, Mailchimp, ConvertKit, or another provider
- Whether it handles list storage, automations, and unsubscribe compliance

### 2.3 Which traffic source launches first?
Missing from:
- [FUNNEL_SPEC.md](/c:/Users/longy/itay-workspace/iherb/docs/FUNNEL_SPEC.md)
- [EXECUTIVE_SUMMARY.md](/c:/Users/longy/itay-workspace/iherb/docs/EXECUTIVE_SUMMARY.md)

Need to define:
- Facebook groups
- TikTok/Reels
- SEO
- Influencer/partner posts

### 2.4 Which products are actually linked?
Missing from:
- [RESULT_PROFILES.md](/c:/Users/longy/itay-workspace/iherb/docs/RESULT_PROFILES.md)
- [AFFILIATE_STRATEGY.md](/c:/Users/longy/itay-workspace/iherb/docs/AFFILIATE_STRATEGY.md)

Need to define:
- Exact SKUs versus category-level recommendations
- Whether recommendations are static or updated manually

### 2.5 What consent language is shown before collecting the email?
Missing from:
- [EMAIL_CAPTURE_FLOW.md](/c:/Users/longy/itay-workspace/iherb/docs/EMAIL_CAPTURE_FLOW.md)
- [DATABASE_SCHEMA.md](/c:/Users/longy/itay-workspace/iherb/docs/DATABASE_SCHEMA.md)

Need to define:
- Marketing consent text
- Whether health-related answers are stored
- Data retention period

### 2.6 What is the launch domain and public brand voice?
Missing from:
- [PRODUCT_SPEC.md](/c:/Users/longy/itay-workspace/iherb/docs/PRODUCT_SPEC.md)
- [SEO_STRUCTURE.md](/c:/Users/longy/itay-workspace/iherb/docs/SEO_STRUCTURE.md)

Need to define:
- Public domain name
- Whether the visible brand is English or Hebrew
- Whether the tone is more editorial or more utility-driven

## 3. Missing Business Decisions

### 3.1 Is Phase 1 result-gated by email or not?
Decision needed:
- Either full result is email-gated
- Or the full result is free and email is only for follow-up

Why this is business-critical:
- It determines conversion rate, lead value, and user trust.

### 3.2 Is the five-email nurture part of the launch or not?
Decision needed:
- Launch with one transactional email only
- Or launch with the full sequence

Why this is business-critical:
- It determines the amount of automation and copy work before traffic starts.

### 3.3 Are we using a custom database in Phase 1?
Decision needed:
- Provider-only storage
- Airtable/Supabase
- Custom database

Why this is business-critical:
- It changes implementation complexity and privacy handling.

### 3.4 Are 60+ users valid test users?
Decision needed:
- Include them in the funnel
- Or exclude them from validation and copy

Why this is business-critical:
- It changes the accepted traffic mix and the wording of the funnel.

### 3.5 Are results category-based or SKU-based?
Decision needed:
- Link categories only
- Or link specific products per profile

Why this is business-critical:
- It affects maintenance cost and the quality of the recommendations.

### 3.6 What is the first traffic channel?
Decision needed:
- Facebook groups
- TikTok/Reels
- SEO
- Partners/influencers

Why this is business-critical:
- The whole measurement model depends on the first acquisition path.

## 4. Highest-Risk Assumptions

### 4.1 The market will trust an educational affiliate funnel
Risk:
- Users may perceive the funnel as sales-first if the value exchange is not strong enough.

Impact:
- Low quiz starts
- Low opt-in
- Low affiliate clicks

### 4.2 The "not just hormones" frame will resonate
Risk:
- The alternate explanation may be compelling, or it may feel speculative or combative.

Impact:
- Weak positioning
- Lower trust
- Potential backlash in copy

### 4.3 Email gating will not depress completion too much
Risk:
- Requiring email before the full result may cut off users before they see enough value.

Impact:
- Lower opt-in and lower end-to-end conversion

### 4.4 The four profiles are distinct enough
Risk:
- The scoring may produce overly broad or overlapping profiles.

Impact:
- Generic recommendations
- Weak personalization
- Lower affiliate CTR

### 4.5 Affiliate economics will support the funnel
Risk:
- Commission value may be too low to justify acquisition and content effort without repeat clicks.

Impact:
- Positive engagement but weak business viability

### 4.6 The first traffic channel can supply enough qualified users cheaply
Risk:
- Facebook groups, TikTok, or SEO may not deliver enough volume or may bring unqualified traffic.

Impact:
- Slow learning cycle
- Misleading metrics

### 4.7 Compliance language will remain acceptable
Risk:
- Supplement claims, disclosures, or health-related copy may need tighter controls than currently specified.

Impact:
- Rewrites after launch
- Slower deployment

## 5. Recommended Priority Order
1. Decide the email gating model.
2. Decide whether Phase 1 includes nurture or only transactional email.
3. Decide the first acquisition channel.
4. Decide whether the initial data store is provider-only or database-backed.
5. Decide exact recommendation granularity: categories or SKUs.
6. Decide whether 60+ remains inside the validated ICP.
