# Google Ads Audit Report

Account: 190-382-6374  
Period: Jan 1-Apr 30, 2026  
Source: Google Ads overview CSV export, validated against a fresh Chrome export

## Investment Summary

- Total invested: ₹104,463.35
- Clicks: 48,834
- Conversions: 3,247
- Blended cost per conversion: ₹32.17
- Optimization score shown in export: 95.2%
- Mobile spend: ₹71,937.42, or 68.9% of total spend

## Validation Result

The provided CSV bundle was found at `/Users/satyyy/Documents/Overview_cards_csv(2026-05-19_02_30_47).zip`. The path in the prompt pointed to Downloads, but that exact file was not there.

A fresh export was downloaded from the live Google Ads overview in Chrome at `/Users/satyyy/Downloads/Overview_cards_csv(2026-05-19_02_46_33).zip`. It matched the provided export across all 15 CSV files.

Campaign, time-series, device, and network totals reconcile to the same spend total: ₹104,463.35. This aligns with the live Google Ads rounded overview value of ₹104K.

## What Went Wrong

- Budget concentration was high: the top two campaigns used 81% of spend.
- Query control was loose: top keyword rows were broad match.
- Duplicate keyword themes created overlap: duplicated keyword rows accounted for ₹31,193.77 of displayed keyword spend.
- Displayed search-term waste was material: ₹18,095.04 in displayed search-term spend showed 0 conversions.
- Competitor-like and generic AI discovery queries leaked spend: ₹9,782.83 in displayed search-term spend matched this pattern.
- Lead quality was not fully visible: the live lead funnel showed raw leads, but qualified and converted lead stages were blank.
- Chrome Extension had weak economics: ₹7,777.25 spend, 58 conversions, ₹134.09 CPA.
- Mobile targeting is risky right now: mobile phones received 68.9% of spend, but the website is not yet optimal for mobile users.

## Mobile Targeting Decision

Avoid or heavily reduce mobile targeting until the website is mobile-optimized.

The data shows mobile phones generated large volume: ₹71,937.42 spend, 46,226 clicks, and 2,518.42 conversions. However, because the website experience is not yet ready for mobile users, this traffic may create misleading lead volume and weak downstream quality. Before spending more on mobile, fix mobile page speed, layout readability, CTA visibility, form usability, and conversion tracking.

Recommended interim setting: exclude mobile devices or apply a strong negative mobile bid adjustment where campaign type allows it. Keep desktop/computer traffic prioritized while the website is rebuilt for mobile conversion.

## Criteria Before Running Ads Again

- Intent fit: spend only on searches tied to buyer workflow pain, not broad AI browsing or competitor curiosity.
- Conversion quality: track raw leads, qualified leads, meetings booked, pipeline, and paid conversion separately.
- CPA guardrails: set campaign-level stop-loss thresholds and reallocate toward proven sub-₹35 CPA segments.
- Match type control: move proven winners toward phrase/exact match; use broad match only with strong negatives and conversion history.
- Negative keywords: review search terms weekly and block irrelevant competitors, generic tools, research-only terms, and low-fit product categories.
- Budget concentration: avoid allowing two campaigns to take more than 60-65% of spend unless quality-stage conversion data supports it.
- Device/network quality: monitor mobile, Search, Cross-network, Display, YouTube, and Search Partners separately for qualified conversions, not just cheap clicks.
- Mobile readiness: do not scale mobile spend until the landing page is fast, responsive, readable, and conversion-ready.

## Immediate Next Actions

- Add negatives from competitor-like and generic zero-conversion search terms.
- Separate brand, competitor, meeting/transcription, productivity, and workflow themes into cleaner campaigns.
- Pause or cap campaigns above target CPA until qualified lead data is available.
- Fix lead-stage tracking so raw leads do not hide poor downstream quality.
- Keep Performance Max only if qualified lead quality confirms the low CPA is real.
- Reduce or exclude mobile targeting until the mobile website experience is fixed.
