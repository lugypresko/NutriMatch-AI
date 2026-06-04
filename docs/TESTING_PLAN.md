# Testing Plan

## Objective
Verify that the validation funnel works before launch.

## Manual Test Cases

### Landing Page
- Page loads on mobile
- Primary CTA starts quiz
- Hebrew text fits containers
- Disclaimer visible

### Quiz
- All questions render
- Single-choice questions allow one answer
- Multi-choice question allows multiple answers
- Back navigation works
- Progress indicator updates
- Quiz completes

### Result Logic
- Muscle answers produce Muscle Loss Type
- Hot flash/sleep answers produce Hormonal Type
- Stress/energy answers produce Stress Type
- Digestion answers produce Gut Health Type
- Tie-breaker uses primary goal

### Email Capture
- Valid email submits
- Invalid email shows error
- Result appears after submit
- Lead appears in selected provider/storage
- Email sequence starts if configured

### Affiliate Links
- CTA opens correct outbound URL
- affiliate_click event fires
- Disclosure is visible near links

### Analytics
- page_view fires
- quiz_start fires
- quiz_complete fires
- email_submit fires without PII
- result_view fires
- affiliate_click fires

## Browser Coverage
Minimum:
- Mobile Chrome
- Mobile Safari
- Desktop Chrome

## Accessibility Checks
- Keyboard navigation for form controls
- Labels for inputs
- Contrast is readable
- Tap targets large enough

## Launch Blockers
- Quiz cannot complete
- Result profile is wrong
- Email capture broken
- Affiliate links broken
- Missing privacy or disclosure copy
- Analytics sending raw email or PII

