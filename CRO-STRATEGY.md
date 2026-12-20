# CRO Strategy — Talent Global

## Business context
Talent Global connects U.S. businesses with vetted remote professionals from Latin America. The landing page should turn qualified business visitors into discovery-call bookings.

**Primary conversion objective:** the project brief sets a target of 30% of visitors clicking to book a call. This is a target, not an observed baseline or a guaranteed result.
**Primary CTA:** Book a free discovery call — https://calendly.com/talent-global/chat_with_us

## Audience
Owners and decision-makers at small and growing U.S. businesses who need reliable support while controlling hiring time and cost.

Likely questions: Can I find the right skills and communication style? How soon can I interview candidates? Which roles are available? How does pricing work? Who manages the hire? What if the match is not right?

## Value proposition
**Build your team. Not your overhead.** Access pre-vetted remote professionals from Latin America through a guided sourcing and screening process, with flexible hiring options and no recruitment, setup, or service fees.

Public proof points represented in this concept: interviews with pre-selected candidates in around 10 days, options starting at $7/hour, and a satisfaction guarantee with free replacement. Revalidate all claims with the business before production.

## Page flow
1. Hero: outcome, audience, differentiator, primary CTA; secondary path to process details.
2. Proof strip: timing, starting price, fees, and guarantee.
3. Why Talent Global: fit, process, and value.
4. Talent roles: role categories that help visitors self-identify.
5. How it works: clear steps and reduced uncertainty.
6. Founder quote: attributable company-level social proof, not invented client reviews.
7. FAQs: timing, roles, management, pricing, and replacement.
8. Final CTA: repeat the booking action after objections have been addressed.

## Offer clarity and commercial terms
Published pricing is represented as three experience tiers: Entry $7–10/hour, Mid $11–15/hour, and Expert $16+/hour. The public site also states a 20-hour/week minimum, bi-weekly billing based on hours worked, and no recruitment or setup fees. These terms should be reconfirmed with Talent Global before production.

## CRO hypotheses
| Hypothesis | Change | Expected signal |
|---|---|---|
| Outcome-led hero clarifies the offer | Lead with team growth and lower overhead | Higher hero CTA click rate |
| Early proof reduces uncertainty | Place factual proof near the hero | Higher CTA engagement |
| Role groupings improve relevance | Group roles by business function | More role-section engagement |
| Process transparency reduces perceived effort | Show the steps visually | Higher process-to-CTA progression |
| FAQs address late-stage objections | Answer key buying questions | More final CTA clicks |

These are hypotheses, not measured results. No conversion lift is claimed.

## Measurement
Primary KPI: unique visitors clicking any booking CTA / unique landing-page visitors.
Secondary metrics: hero CTA click rate, CTA clicks by placement, section reach, FAQ opens, outbound booking-page visits, completed bookings if Calendly data is available.

Experiment backlog: hero headline, CTA wording, proof-point order, short vs. expanded FAQ, role cards vs. searchable role directory. Change one major variable per experiment and define success criteria before launch.

## Implementation notes
- Booking CTAs use the public Calendly URL.
- CTA clicks push a cta_click event to window.dataLayer with cta_location and cta_label.
- Connect GTM/GA4 only after receiving the production measurement ID and confirming consent requirements.
- Do not send personally identifiable information in analytics events.
- Verify pricing, terms, guarantee, testimonials, and availability before launch.