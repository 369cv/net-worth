# Waitlist survey

Two-step intake. Step 1 is the waitlist form (email, name, segment). Step 2 is an optional survey of about 16 screens and 2 minutes. It branches by segment and shows prices in USD, or in AED for the UAE and Gulf.

## Index

| Piece | File | What it does |
|---|---|---|
| Survey UI | `assets/survey.js` | Questions, branching, AED pricing; saves one row to Wix CMS `WaitlistSurvey` |
| Waitlist hook | `assets/site.js` | Starts the survey after signup; sends the true segment to `/api/waitlist` |
| Styles | `assets/site.css` (`.sv*`) | Survey layout, 44px tap targets, reduced motion |
| Storage | Wix site "Net Worth — Join" → CMS → Waitlist Survey | Visitors can only insert; only admins can read. Export to CSV from the Wix dashboard |

## What each question proves to investors

| Question | Investor question it answers |
|---|---|
| Segment, region | Who is the ideal customer and where are they (ICP, go-to-market) |
| `today` (current tool) | Who the competition and alternatives are |
| `pain`, `freq` | Is the problem real, and how often it happens (urgency) |
| `why_now` | Why now |
| Segment branch questions | How deep and complex the need is, which shows segment size and wedge |
| `features` (pick 3) | What to build first (MVP scope by segment) |
| `spend` | What they spend now (budget to take over) |
| `price_yes` / `price_no` | Willingness to pay (a simplified Van Westendorp price test) |
| `disappoint` | Pull: the Sean Ellis "very disappointed" test |
| `commit` | Real commitment: founder call, paying a founding price, referrals |
| `heard` | Which acquisition channels work |
| `must` | Customer quotes in their own words, for the deck |

## Segments and their extra questions

| Segment | Extra questions |
|---|---|
| Individual | `ind_accounts` |
| Couple | `ind_accounts`, `cpl_split` |
| Business owner | `biz_banks`, `biz_mix`, `biz_entities` |
| Real estate investor | `re_count`, `re_where`, `re_need` |
| High net worth / family office | `hnw_band`, `hnw_assets`, `biz_entities` |
| Advisor | `adv_clients`, `adv_tools` |
| Employer | `emp_goal` |
| Investor in Net Worth | No survey |

## Metrics and targets

| Metric | Target | Why |
|---|---|---|
| Completion rate | at least 60% | Shows the question length is right |
| "Very disappointed" | at least 40% | Sean Ellis threshold for product/market pull (weaker signal before launch) |
| Would pay the founding price | at least 20% | Willingness to pay |
| Would take a founder call | at least 30% | Pool of people for discovery interviews |
| Median time to complete | 3 minutes or less | Friction check |

## Where the data goes

- Waitlist signups: Wix Forms (unchanged).
- Survey answers: Wix CMS collection `WaitlistSurvey` on the same site. Fields: email, segment, region, currency, complete, seconds, source, answers.
- One row per person. A full survey saves when finished; a partly finished one saves when the visitor leaves the page.
- Prices are stored as the USD tier labels. UAE and Gulf visitors saw the same tiers in AED (rate 3.6725, rounded).
- No setup needed. View or export the answers in Wix: Dashboard → CMS → Waitlist Survey.
