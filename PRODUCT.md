# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

General PC buyers who need to choose compatible parts and understand the cost before committing. They arrive with either a budget and intent, or a list of parts they want to choose themselves.

## Product Purpose

Help a visitor assemble a PC build that is internally compatible and priced from a part catalogue. Success is a build the visitor can inspect, export and act on without discovering socket, memory, clearance or power conflicts later.

## Positioning

Two paths to the same truth: deterministic rule-based build sheet for a budget-led path, and a manual configurator for visitor-led selection. Compatibility is a checked fact, not a claim.

## Operating Context

A single-page web app with a landing section, a budget-led build form and result, a step-by-step manual configurator, PDF export and a donation/payment action. The catalogue records vendors and links from local and global marketplaces; the manual flow includes Apple, Windows and Linux paths.

## Capabilities and Constraints

- Preset and budget inputs produce a deterministic build sheet.
- A manual configurator lets the visitor select parts category by category.
- A shared compatibility module enforces socket, RAM type, case size, GPU clearance, cooler clearance and PSU wattage rules.
- The implementation is rule-based; there is no AI/Gemini flow. Do not describe it as AI.
- Existing numeric claims such as "2,400+ builds verified" are unverified placeholders and must not be presented as fact.

## Brand Commitments

- Product name: PART PICKER.
- Voice: precise, quiet, useful; no hype or invented authority.
- The user asked for a full redesign of the whole app with a binding visual direction of "soft modern", and asked that changes stay mostly visual while preserving product behavior.

## Evidence on Hand

- `capstone/README.md`: product intent, two flows, catalogue themes and regional retailer context.
- `capstone/src/data/partsCatalog.js` and `capstone/src/data/hardware.json`: real part records, prices, vendors and links.
- `capstone/src/utils/curator.js` and `capstone/src/utils/compatibility.js`: deterministic scoring and hard compatibility rules.
- `capstone/tests/curator.test.mjs`: executable evidence for the compatibility and scoring claims.
- No verified testimonials, customer counts, benchmarks, deployment URL or real AI capability are present; do not fabricate them.
