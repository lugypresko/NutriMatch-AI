# Analytics Spec

## Objective
Measure whether the A/B/C hero experiment validates the Big Idea by increasing quiz starts, quiz completions, email submits, and affiliate clicks.

## Tools
Recommended MVP stack:
- Google Analytics 4
- Meta Pixel if Facebook/Instagram is used
- TikTok Pixel if TikTok is used
- UTM tagging for every campaign link
- Local event store for the MVP dashboard

## Core Rule
The experiment is about the Hero message only.

Only the Hero section varies between `a`, `b`, and `c`.
All lower-page sections stay identical.

## Event Schema
Every event must include `hero_variant`.
Result-flow events may also include `report_template_id`:
- `page_view` on the result page
- `email_submit`
- `affiliate_click`

Tracked events:
1. `hero_variant`
2. `page_view`
3. `quiz_start`
4. `quiz_complete`
5. `email_submit`
6. `affiliate_click`
7. `quiz_abandon` — NEW: where users drop out of the quiz
8. `result_scroll` — NEW: engagement depth on results page
9. `quiz_answer` — PROMOTED: per-step answers to identify friction points

## Funnel Report
Track conversion between:
1. `page_view` (landing)
2. `quiz_start`
3. `quiz_complete`
4. `result page_view`
5. `email_submit`
6. `affiliate_click`

Key drop-off points to watch:
- Landing → quiz_start: measures hero effectiveness
- quiz_start → quiz_complete: measures quiz friction (use `quiz_abandon.step_index` to find the exact drop step)
- quiz_complete → email_submit: measures results page and lead form effectiveness
- email_submit → affiliate_click: measures report content quality

## Required Dimensions
- `hero_variant`
- `source`
- `medium`
- `campaign`
- `content`
- `profile`
- `primary_goal`
- `primary_symptom`
- `device_type`
- `language`
- `age_band` — NEW: from quiz_complete
- `symptom_count` — NEW: from quiz_complete
- `email_captured` — NEW: on affiliate_click events

## Required Dashboard Views
- Traffic by `hero_variant`
- Hero-to-quiz-start conversion rate
- Quiz completion rate by `hero_variant`
- **Quiz abandon by step** — which question loses the most users
- Email opt-in rate by `hero_variant`
- Email opt-in rate by `profile`
- Affiliate CTR by `hero_variant`
- Affiliate CTR by `profile` and `category`
- **result_scroll rate** — % who scroll past fold (proxy for content engagement)
- Profile distribution — how users split across the 4 profiles

## Copy Change Tracking
The June 2026 copy update changed framing across landing, quiz, and results.
To measure impact, compare metrics before/after the deploy date **2026-06-04**:

| Metric | Expected direction |
|--------|-------------------|
| quiz_start rate | ⬆️ (clearer value prop, trust signal before disclaimer) |
| quiz_complete rate | ⬆️ (more conversational question copy) |
| email_submit rate | ⬆️ (benefit-framed CTA + warmer locked state) |
| time-on-results-page | ⬆️ (profile cards more emotionally resonant) |

Segment the comparison by `hero_variant` to avoid confounding the A/B test results.

## Privacy
Do not send raw email addresses or names to analytics tools.
