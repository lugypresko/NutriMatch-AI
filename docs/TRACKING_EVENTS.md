# Tracking Events

## Naming Convention
Use lowercase snake_case.

## Shared Property
Every tracked event must include:
- `hero_variant`

`hero_variant` must be one of:
- `a`
- `b`
- `c`

## Events

### hero_variant
When:
The visitor is assigned to a variant on landing page entry.

Properties:
- `hero_variant`
- `page_path`
- `source`

### page_view
When:
Landing page, quiz page, result page, or other funnel page loads.

Properties:
- `page_path`
- `hero_variant`
- `report_template_id` optional
- `source`
- `medium`
- `campaign`

### quiz_start
When:
User clicks the primary quiz CTA or starts the first question.

Properties:
- `hero_variant`
- `source`
- `campaign`

### quiz_complete
When:
All quiz questions are answered and user is redirected to results.

Properties:
- `hero_variant`
- `profile`
- `primary_goal`
- `top_symptom`
- `report_template_id` optional
- `completion_time_seconds`
- `age_band`
- `symptom_count`

### email_submit
When:
User submits email.

Properties:
- `hero_variant`
- `profile`
- `source`
- `campaign`
- `report_template_id` optional

Do not send the email address to analytics.

### affiliate_click
When:
User clicks an affiliate recommendation.

Properties:
- `hero_variant`
- `profile`
- `category`
- `product_id`
- `outbound_url_domain`
- `placement`
- `report_template_id` optional
- `email_captured` — boolean, did the user submit email before clicking

### quiz_abandon
When:
User exits the quiz before completing it (page unload / back navigation).

Properties:
- `hero_variant`
- `step_index` — which question they were on (0-indexed)
- `step_id` — question id (e.g. `symptoms`, `stressLoad`)
- `answers_given` — count of questions answered so far

### result_scroll
When:
User scrolls past 80% of the results page (indicates engagement beyond the fold).

Properties:
- `hero_variant`
- `profile`
- `report_template_id`
- `email_captured` — boolean

## Not in MVP
The following are intentionally excluded from the final MVP event schema:
- `email_click` (requires email platform integration)

## Promoted from "Not in MVP"
- `quiz_answer` — track per-step to identify drop-off steps. Fire on each `goNext` call with `step_id` and `answer_value`. Capped to avoid PII risk.

## UTM Requirements
All external traffic links should include:
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
