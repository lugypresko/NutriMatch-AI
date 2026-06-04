# Tasks

## Product Tasks

### Task 1: Finalize MVP positioning
Objective:
Lock the first version of the offer and disclaimers.

Acceptance Criteria:
- One primary headline selected
- Educational disclaimer approved
- Affiliate disclosure approved

Technical Notes:
No implementation until copy is approved.

Risks:
Overstated health claims.

### Task 2: Implement landing page
Objective:
Create mobile-first landing page that drives quiz starts.

Acceptance Criteria:
- CTA starts quiz
- Page is responsive
- Tracking page_view and quiz_start works

Technical Notes:
Use static page where possible.

Risks:
Too much copy reduces quiz starts.

### Task 3: Implement quiz
Objective:
Create 7-question quiz and scoring logic.

Acceptance Criteria:
- All questions work
- Four profiles can be produced
- Tie-breaker works
- quiz_complete event fires

Technical Notes:
Client-side scoring is acceptable for MVP.

Risks:
Health data storage without consent.

### Task 4: Implement email capture
Objective:
Capture emails after quiz completion.

Acceptance Criteria:
- Email validates
- Lead is stored or sent to provider
- email_submit event fires without PII

Technical Notes:
Keep provider key server-side.

Risks:
Broken automation or spam compliance gaps.

### Task 5: Implement result pages
Objective:
Show profile-specific educational result and recommendations.

Acceptance Criteria:
- Each profile has a result view
- Affiliate disclosure appears
- affiliate_click event fires

Technical Notes:
Use configurable recommendation data.

Risks:
Product claims may be too strong.

### Task 6: Configure analytics
Objective:
Measure the full validation funnel.

Acceptance Criteria:
- All core events fire
- UTM parameters are captured
- No PII is sent to analytics

Technical Notes:
Use GA4 first, pixels only for active channels.

Risks:
Bad data prevents validation.

### Task 7: Launch preview and QA
Objective:
Verify funnel end to end before public traffic.

Acceptance Criteria:
- Mobile QA passed
- Email capture passed
- Result logic passed
- Affiliate links checked

Technical Notes:
Use preview deployment before production.

Risks:
Launching with broken measurement.

