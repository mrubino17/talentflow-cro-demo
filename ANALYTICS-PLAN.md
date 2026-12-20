# Analytics Plan — Talent Global

## Objective
Measure whether the landing page moves qualified visitors toward a discovery call and identify where the journey loses momentum.

## KPI framework
| Level | Metric | Definition |
|---|---|---|
| Primary | Booking CTA click-through rate | Unique visitors clicking any booking CTA / unique landing visitors |
| Outcome | Completed bookings | Completed discovery calls, if booking-platform data is available |
| Engagement | Section reach | Visitors reaching a key section / landing visitors |
| Engagement | FAQ interaction | Visitors opening at least one FAQ / landing visitors |
| Diagnostic | CTA placement | Clicks segmented by cta_location |

The brief's 30% click-to-book target is a goal, not a measured baseline or promise.

## Event specification
| Event | Trigger | Parameters |
|---|---|---|
| cta_click | Click on any element with data-cta | cta_location, cta_label |
| section_view | Key section enters viewport | section_id |
| faq_open | FAQ item expands | faq_question |
| booking_complete | Booking confirmation received | Configure only if supported booking integration exists |

The current JavaScript emits cta_click to window.dataLayer. Other events are planned, not implemented.

## CTA locations
announcement, nav, hero-primary, hero-secondary, roles, pricing-entry, pricing-mid, pricing-expert, process, faq-contact, final, footer.

## Setup checklist
1. Confirm production domain and analytics owner.
2. Create or identify the GA4 property.
3. Configure GTM and consent behavior.
4. Map cta_click to a GA4 event and register cta_location as an event-scoped custom dimension.
5. Add section and FAQ events if deeper engagement diagnostics are needed.
6. Connect booking completion only through a supported Calendly integration or confirmation-page signal.
7. Verify events in GTM Preview and GA4 DebugView.
8. Record a baseline before experiments.

## Reporting
Review weekly: traffic sources, primary CTA rate, placement performance, completed bookings if measurable, device differences, FAQ interactions, and section reach.

## Privacy and data quality
Do not collect personal data in custom event parameters. Respect consent requirements, filter internal/test traffic, keep event names consistent, and distinguish outbound booking clicks from completed bookings.