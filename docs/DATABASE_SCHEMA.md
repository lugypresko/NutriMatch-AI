# Database Schema

## MVP Position
A full database is optional for Phase 1. If the selected email platform stores leads and tags, the MVP can avoid a database.

If storing quiz submissions is required, use the following minimal schema.

## Table: leads

Fields:
- id: uuid, primary key
- email: text, required
- first_name: text, optional
- profile: text, required
- primary_goal: text, optional
- top_symptom: text, optional
- source: text, optional
- medium: text, optional
- campaign: text, optional
- content: text, optional
- consent_marketing: boolean, required
- created_at: timestamp

## Table: quiz_submissions

Fields:
- id: uuid, primary key
- lead_id: uuid, nullable
- profile: text, required
- answers_json: json, required
- source: text, optional
- campaign: text, optional
- completion_time_seconds: integer, optional
- created_at: timestamp

Privacy note:
Only store quiz answers if there is clear consent and a product need.

## Table: affiliate_clicks

Fields:
- id: uuid, primary key
- lead_id: uuid, nullable
- profile: text, optional
- category: text, required
- product_id: text, optional
- destination_url: text, required
- placement: text, optional
- source: text, optional
- campaign: text, optional
- created_at: timestamp

## Table: experiments

Optional later.

Fields:
- id: uuid, primary key
- experiment_key: text
- variant: text
- user_key: text
- created_at: timestamp

## Data Minimization
Do not store:
- Medication details
- Medical diagnoses
- Lab results
- Free text health narratives

