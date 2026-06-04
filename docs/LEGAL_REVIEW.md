# Legal Review

Reviewed files:
- [גילוי נאות.txt](</c:/Users/longy/itay-workspace/iherb/גילוי נאות.txt>)
- [מדיניות פרטיות.txt](</c:/Users/longy/itay-workspace/iherb/מדיניות פרטיות.txt>)

This is a product/compliance review, not legal advice.

## 1) Missing Clauses

### Privacy policy
- Site operator name: `The Menopause Myth`.
- Owner/controller full name.
- Contact email for privacy requests; the file still contains `[EMAIL]`.
- Clear description of what personal data is collected: email, first name, quiz answers, lead source, `hero_variant`, analytics events, and affiliate click events.
- Purpose statement for each data type, especially email capture, profiling, analytics, and retargeting.
- Retention period or deletion policy for leads, events, and outbox records.
- Named third-party processors actually used in the product, not placeholders.
- Cross-border transfer disclosure if any processor stores or processes data outside Israel.
- User rights section: access, correction, deletion, and how to submit a request.
- Security measures section.
- Cookie and localStorage disclosure that names the experiment cookie and analytics usage.
- Explicit statement that quiz data is used to tailor the result, improve the service, and compare performance between site variants.
- Consent language for marketing emails and any optional profiling beyond the minimum required to deliver the requested service.
- A clear statement about whether health-related quiz answers are stored, for how long, and whether they are required or optional.

### Affiliate disclosure
- It does not clearly say that the site may receive compensation from iHerb.
- It does not say that affiliate links may generate commission at no extra cost to the user.
- It does not say the disclosure appears before the first affiliate link or above the fold.
- It does not say the disclosure is shown in the same medium as the claim.
- It does not say whether free products were received for review, if applicable.
- It does not identify the site as independent and not iHerb.

## 2) Potential Compliance Risks

- The quiz asks for age and symptom/health-adjacent information. That raises sensitivity and increases the need for clear notice, purpose limitation, and explicit user understanding.
- The current privacy text is a template with placeholders, so it is not ready for publication.
- The current disclosure is likely too generic to satisfy iHerb’s affiliate disclosure expectations if it is only shown on a separate page.
- If analytics or pixels run before notice/consent is presented, there is a disclosure risk for cookies and tracking technologies.
- Storing leads, events, and quiz answers in local JSON files may still create a personal-data database obligation analysis under Israeli law, even though recent amendments reduced the registration burden for some databases.
- The policy does not yet explain data retention or deletion, which is a common compliance gap and a practical risk if a user asks to be removed.
- The policy does not yet explain third-party sharing with analytics or email vendors.
- If the site uses Meta/TikTok/other pixels, the current privacy text does not mention them.
- If affiliate links are presented without a visible disclosure near the first claim/link, the page may be out of step with iHerb’s affiliate rules.

## 3) Recommended Changes

### Privacy policy
- Replace the template with a real policy naming the operator, controller, and contact email.
- Add a short table of data categories, purposes, recipients, retention, and legal basis/consent language.
- Add a cookie and localStorage section that names the experiment cookie and analytics uses.
- Add a rights section: access, correction, deletion, and response channel.
- Add a retention section with explicit numbers:
  - Leads: 24 months
  - Analytics: 26 months
  - Audit/outbox logs: define separately if retained
- Add a third-party/processor section naming the real providers used in production, such as:
  - Google Analytics
  - PostHog
  - Mailerlite or Brevo
  - Vercel
  - Cloudflare
- Add a plain-language statement that quiz answers are for educational segmentation and not diagnosis.
- Add an explicit marketing consent checkbox for email capture if the email will be used for nurture or promotional follow-up.
- Add a security summary with reasonable technical and organizational measures.

### Affiliate disclosure
- Put a short affiliate disclosure directly on the landing page, near the first affiliate-intent area.
- Use plain language such as: the site may earn a commission if the user buys through affiliate links, at no extra cost to the user.
- Keep the disclosure visible without scrolling and do not rely on a footer-only or legal-page-only disclosure.
- If any product was provided free or compensated for review, say so explicitly.
- Keep the disclosure in the same medium as the claim and avoid hover-only or pop-up-only disclosure.
- Use the disclosure text above the first affiliate link, not only on `/affiliate-disclosure`.

### Product implementation
- Present the privacy notice before or at the point of email collection.
- Add separate checkboxes for:
  - `I confirm I want the result by email.`
  - `I have read the privacy policy.`
  - `I agree to receive future content and updates.` only if marketing emails are planned.
- Keep marketing consent separate from operational consent.
- Add a short cookie/tracking notice if analytics or pixels are active.
- Verify whether the data handling setup triggers any database notice or filing obligation under current Israeli privacy rules.
- Avoid bundling service delivery consent with future marketing consent in a single checkbox.
- Show a cookie notice from day one if GA4, Meta Pixel, TikTok Pixel, or similar tools are active.

## 4) Source Notes

Official and primary sources reviewed:
- [iHerb Affiliate Terms & Conditions](https://www.iherb.com/lp/affiliate-terms-and-conditions)
- [Privacy Protection Council, Ministry of Justice](https://www.gov.il/en/departments/units/privacy_protection_council)
- [National Insurance privacy policy example](https://www.btl.gov.il/English%20Homepage/About/Pages/MdiniyutPratiut.aspx)
- [Privacy Authority: database deletion / registration update page](https://www.gov.il/he/service/registered_database_deletion)

Relevant iHerb disclosure language observed in the affiliate terms:
- Disclosures must be clear and concise.
- Disclosures must appear at the beginning of the claims.
- Disclosures should be above the fold.
- Disclosures should not be hidden in a legal page.
- Pop-up, hover, and button-only disclosures are prohibited.
