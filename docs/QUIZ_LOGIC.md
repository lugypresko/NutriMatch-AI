# Quiz Logic

## Objective
Segment users into one of four educational profiles using a short quiz.

## Profile Outputs
- Profile A: Muscle Loss Type
- Profile B: Hormonal Type
- Profile C: Stress Type
- Profile D: Gut Health Type

## Questions

### Q1: Age Range
Options:
- 45-49
- 50-54
- 55-59
- 60+

Purpose:
Context only. Do not exclude users, but keep messaging focused on 45-58.

### Q2: Main Symptoms
Multiple choice:
- Weight gain
- Low energy
- Poor sleep
- Hot flashes
- Mood changes
- Brain fog
- Bloating or digestion issues
- Muscle weakness or body composition change

Scoring:
- Muscle Loss: weight gain, muscle weakness, body composition
- Hormonal: hot flashes, sleep disruption, mood changes
- Stress: low energy, poor sleep, brain fog, mood changes
- Gut Health: bloating, digestion issues

### Q3: Activity Level
Options:
- I do not exercise regularly
- Light activity
- Strength or fitness 1-2 times per week
- Strength or fitness 3+ times per week

Scoring:
- Low activity plus body change increases Muscle Loss score
- High activity plus recovery issues increases Muscle Loss score

### Q4: Sleep Quality
Options:
- Good
- I wake up sometimes
- I wake up often
- Sleep is one of my biggest problems

Scoring:
- Poor sleep increases Hormonal and Stress scores

### Q5: Stress Load
Options:
- Low
- Medium
- High
- Very high

Scoring:
- High stress increases Stress score

### Q6: Digestion Pattern
Options:
- Usually comfortable
- Occasional bloating
- Frequent bloating or discomfort
- Digestion affects my daily routine

Scoring:
- Frequent issues increase Gut Health score

### Q7: Primary Goal
Options:
- Better energy
- Better sleep
- Support body composition and muscle
- Support hot flashes or hormonal balance
- Better digestion

Scoring:
- Energy: Stress or Muscle Loss
- Sleep: Hormonal or Stress
- Body composition: Muscle Loss
- Hot flashes: Hormonal
- Digestion: Gut Health

## Tie-Breaking
If two profiles tie:
1. Use Q7 primary goal
2. Use strongest symptom from Q2
3. If still tied, default to Stress Type because it is broad and nurture-friendly

## Required Safeguards
- Add disclaimer before result
- Do not diagnose
- Do not say supplements treat symptoms
- Encourage consulting a professional for pregnancy, medication, chronic conditions, or severe symptoms

