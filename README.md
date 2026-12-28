# claude-guest-list

A static page for sharing a Claude invite link, styled as a club night.

Live: https://jamm87.github.io/claude-guest-list/

## What guest access includes

A guest pass is a free 7-day trial of Claude Pro, unless the offer behind the link says otherwise.

- More usage than the Free plan (usage limits still apply)
- Claude Code
- More models, including Opus
- Longer, multi-step tasks, plus handing off and scheduling tasks
- Projects and Research
- Not included: API usage through the Claude Console

Conditions:

- Only for people who have never had a paid subscription to, or free trial of, any Claude product
- One per person and per account
- Renews as a paid subscription at the standard price unless you cancel before the trial ends

Sources (checked December 2026): [Guest Pass Terms](https://www.anthropic.com/legal/guest-pass-terms), [What is the Pro plan?](https://support.claude.com/en/articles/8325606-what-is-the-pro-plan), [Pricing](https://claude.com/pricing).

## Setup

1. The invite link is in `REFERRAL_URL`, at the top of `app.js`.
2. Open `index.html`, or publish the folder on any static host.

Fonts are bundled in `fonts/` (Oswald and Space Mono, OFL licence).
