# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: developers and small teams running live web apps who might adopt Tenty. They land here from Tenty, GitHub or a link and want to know who is behind the product and whether to trust him with their production apps. Success means they click through to tenty.dev

Secondary: recruiters and hiring managers, served by Recruiter mode and LinkedIn

## Product Purpose

The personal site of Sergiu Beşliu (wyodeb), a Software Architect from Chișinău, Moldova with 15+ years of Ruby on Rails, AWS and backend systems. It exists to make the founder of Tenty credible and memorable, and to send the right visitors to tenty.dev

## Positioning

A senior engineer who has carried real production weight (payments, exchanges, state records, OCR, a zero-downtime Rails modernization) and now builds the robot that checks deploys that "passed". Self-ironic in tone, factual underneath. Based in Chișinău, Moldova

## Operating Context

One prerendered page served from Vercel. Visitors read it once, usually on a laptop or phone, often arriving from Tenty or GitHub. Crawlers and AI agents are welcome readers too (llms.txt, JSON-LD)

## Capabilities and Constraints

- Recruiter mode is required: a toggle that swaps every joke for its serious twin, also reachable via `?mode=recruiter`
- Copy may be edited, but facts and numbers in `src/content.ts` stay true; no new claims without confirmation
- The note-to-machines section and no-JS readability are optional
- Stack: React + Vite with SSR prerender (`scripts/prerender.mjs`)
- Public email is not set yet (`LINKS.email` empty)

## Brand Commitments

- The `wyodeb` handle is the brand mark
- Moldova is where he is from and shows as the location; the site is English only (user decision, 2026-11-30)
- Voice: dry, self-deprecating, every joke paired with a serious twin
- Copy rules: no "X, never Y" contrasts; the last phrase of a text block never ends with a period

## Evidence on Hand

Career facts and metrics in `src/content.ts`, mirrored in `public/llms.txt`. No photo, testimonials or Tenty screenshots supplied; do not fabricate any

## Product Principles

- Tenty is the destination; everything else builds the trust to click
- Proof over adjectives: real numbers, real systems
- The joke and the fact always coexist
- Rooted in a real place and a real person
