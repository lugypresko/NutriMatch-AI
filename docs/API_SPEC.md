# API Spec

## MVP API Surface
Only add API endpoints if the implementation needs server-side email capture or click logging.

## POST /api/leads

Purpose:
Create or update an email lead after quiz completion.

Request:
```json
{
  "email": "user@example.com",
  "firstName": "optional",
  "profile": "stress",
  "primaryGoal": "better_sleep",
  "topSymptom": "poor_sleep",
  "utm": {
    "source": "facebook",
    "medium": "social",
    "campaign": "mvp",
    "content": "post_1"
  },
  "consentMarketing": true
}
```

Response:
```json
{
  "ok": true,
  "leadId": "uuid-or-provider-id"
}
```

Validation:
- email required and valid
- profile must be one of: muscle_loss, hormonal, stress, gut_health
- consentMarketing must be true for nurture emails

## POST /api/affiliate-click

Purpose:
Record outbound affiliate click if not relying only on analytics.

Request:
```json
{
  "profile": "muscle_loss",
  "category": "protein",
  "productId": "optional",
  "destinationUrl": "https://example.com",
  "placement": "result_primary"
}
```

Response:
```json
{
  "ok": true
}
```

## Error Format
```json
{
  "ok": false,
  "error": "validation_error",
  "message": "Email is required"
}
```

## Security
- Rate limit lead submission if public API is used
- Never expose email provider API keys client-side
- Do not log raw sensitive data

