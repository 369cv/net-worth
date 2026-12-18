# Net Worth: UAE SME debt marketplace copy

Replacement copy for the landing page (`index.html`), organized by HTML section, with micro-copy for every mockup. Headings keep the current style: the first action word in italics, written as `<em>Word</em>`.

## Index

| # | Section | `index.html` anchor | Replaces |
|---|---|---|---|
| 0 | Global facts and wording rules | — | — |
| 1 | Navigation | `<nav>` | Products menu (Spending, Investing, Forecasting, Couples) |
| 2 | Hero | top of page | "Simplify your money" |
| 3 | How it works | `#how` | Connect, See, Plan |
| 4A | Vetted deal flow | `#track` | Spending calendar and budget widgets |
| 4B | Intelligent credit underwriting | "Ask anything" block | Dining breakdown chat |
| 4C | Grow fixed-income wealth | `#grow` | S&P 500 and crypto allocation |
| 4D | Forecast compounding returns | forecast block | US compounding calculator |
| 5 | For businesses | Couples callout | Couples section |
| 6 | Roadmap | `#roadmap` | Product roadmap |
| 7 | Testimonials | testers block | Maya, Chris, Lena |
| 8 | For investors in Net Worth | `#investors` | Fundraising callout |
| 9 | FAQ | `#faq` | Budgeting app FAQs |
| 10 | Join and waitlist modal | `#download`, `#wl` | Join section and role list |
| 11 | Footer and regulatory disclaimer | `<footer>` | US disclaimer |
| 12 | Page metadata | `<head>` | Title, description, Open Graph |
| 13 | Follow-up changes in code | — | Survey, Wix form, other pages |

---

## 0. Global facts and wording rules

Use these facts everywhere so the page stays consistent.

| Fact | Value |
|---|---|
| Minimum per note | AED 1,000 |
| Target net return | 10%–16% p.a., after fees, before any defaults |
| Repayment | Monthly principal and profit |
| Funding size for SMEs | AED 100,000 – AED 2,000,000 |
| SME eligibility | UAE Mainland or Free Zone, 12+ months trading, audited or verifiable financials |
| Decision time | In as little as 48 hours from a complete application |
| Risk tiers | A (lowest), B, C (highest) |
| Onboarding | UAE Pass, Emirates ID, passport for non-residents |
| Payouts | To the investor's UAE bank account (Emirates NBD, Mashreq, FAB, ADCB and others) |
| Currency | AED (pegged at 3.6725 per USD) |

Wording rules (these keep the copy defensible while you are unlicensed):
- Always say **target** or **projected** before a return. Never say "guaranteed", "safe" or "risk-free".
- Never say "licensed", "regulated" or "approved" until a licence is granted. Say "applying for authorisation" or "pre-launch".
- Say "Sharia-compliant structures (Murabaha)", not "Sharia-certified", until a Sharia board has issued a fatwa.
- Label every deal card, chart and persona as **illustrative** with a small note.
- "Collateral-free" is fine, but add "personal guarantees may apply" wherever it appears.

---

## 1. Navigation

```html
<nav>
  <a class="logo" href="/">Net Worth</a>
  <a href="#investors-how">For Investors</a>
  <a href="#businesses">For Businesses</a>
  <a href="#how">How It Works</a>
  <a href="/sharia-compliance">Sharia &amp; Compliance</a>
  <a href="/resources">Resources</a>
  <a class="nav-login" href="/app">Log in</a>
  <a class="btn" data-waitlist="nav">Request access</a>
</nav>
```

If you keep the dropdown, use these items:

| Item | Description line |
|---|---|
| For Investors | Fixed-income notes from AED 1,000 |
| For Businesses | Working capital and invoice finance |
| How It Works | From UAE Pass to monthly repayments |
| Sharia & Compliance | Murabaha structures and investor protection |
| Resources | Guides, risk explainers and market notes |

---

## 2. Hero

```html
<span class="eyebrow">Private beta · UAE SME Debt Marketplace</span>
<h1><em>Fund</em> the future. <em>Own</em> your yield.</h1>
<p class="sub">Lend directly to vetted, revenue-generating UAE businesses. Target 10%–16% net annual returns, paid back monthly, from AED 1,000 per note.</p>
<a class="btn btn-light" data-waitlist="hero" data-role="retail">Start Investing →</a>
<a class="btn" data-waitlist="hero-sme" data-role="sme">Apply for Funding</a>
<p class="hero-note">Pre-launch. Capital at risk. Target returns are not guaranteed.</p>
```

Shorter headline option: `<h1><em>Own</em> your yield.</h1>`

Trust strip under the hero (replaces the bank logos):
> UAE Pass sign-in · Segregated client money accounts · Sharia-compliant options · Built for DIFC, ADGM and onshore UAE rules

---

## 3. How it works (`#how`)

```html
<span class="eyebrow">How it works</span>
<h2><em>Start</em> in minutes</h2>
<p>Three steps from sign-up to monthly income.</p>
```

| Step | Title | Body |
|---|---|---|
| 1 | Verify in minutes | Sign in with UAE Pass and scan your Emirates ID. International investors verify with a passport and proof of address. |
| 2 | Browse vetted UAE SMEs | Every business is credit-scored and given a risk tier from A to C. Review audited cash flows, the AI credit summary and the terms, including Sharia-compliant Murabaha options. |
| 3 | Earn monthly repayments | Invest from AED 1,000 per note. Principal and profit are paid out monthly, straight to your UAE bank account. |

---

## 4A. Vetted deal flow (`#track`)

```html
<h2><em>Vetted</em> deal flow</h2>
<p class="lead-b">Real businesses. Clear terms.</p>
<p>Fewer than 1 in 10 applicants make it to the marketplace. Each listing shows what the money is for, how it's repaid and what happens if it isn't.</p>
```

Mockup: deal cards (replaces the spending calendar and budget widgets)

| Card field | Card 1 | Card 2 | Card 3 |
|---|---|---|---|
| Business | Dubai Logistics Co. | Abu Dhabi MedTech | Sharjah Foods Trading |
| Type | Working Capital | Invoice Financing | Murabaha · Inventory |
| Target return | 13.5% p.a. | 11.8% p.a. | 12.6% p.a. profit rate |
| Term | 12 months | 90 days | 6 months |
| Risk tier | Tier A | Tier A | Tier B |
| Amount | AED 750,000 | AED 320,000 | AED 480,000 |
| Progress | 68% funded · 41 investors | 92% funded · 63 investors | 24% funded · 12 investors |
| Repayment | Monthly | At maturity, from invoice | Monthly |
| Button | View note | View note | View note |
| Badge | Free Zone · JAFZA | Mainland · Abu Dhabi | Mainland · Sharjah |

Card micro-copy:
- Filter chips: `All` · `Tier A` · `Tier B` · `Tier C` · `Sharia-compliant` · `Under 6 months`
- Sort: `Highest yield` · `Shortest term` · `Closing soon`
- Empty state: `No notes match these filters. New notes open most weeks.`
- Closing-soon tag: `Closes in 2 days`
- Footnote: `Illustrative listings. Not live offers.`

---

## 4B. Intelligent credit underwriting (replaces "Ask anything")

```html
<h2><em>Intelligent</em> credit underwriting</h2>
<p>Our credit engine reads two years of bank statements and VAT returns, then our credit team makes the call. Every score comes with the reasons behind it.</p>
```

Mockup: credit analysis panel (replaces the dining chat)

Prompt bar: `Ask about any SME: "Why is Dubai Logistics Co. Tier A?"`

Response card:

| Label | Value |
|---|---|
| Title | SME Credit Analysis · Dubai Logistics Co. |
| Data verified | 24 months of UAE bank statements and FTA VAT returns |
| Revenue (trailing 12 months) | AED 8.4M · up 22% year on year |
| Debt-service coverage | 1.8x |
| Customer concentration | Top customer 18% of revenue |
| Payment history | No missed payments on existing facilities |
| Trade licence | Valid until Mar 2028 · JAFZA |
| Credit score | 742 / 900 |
| Risk tier | A |
| Recovery plan | Personal guarantee from founders · assignment of receivables |

Response text:
> Dubai Logistics Co. is rated Tier A. Cash flow covers repayments 1.8 times, revenue grew 22% last year and no single customer is more than 18% of sales. Main risk: fuel costs, which squeezed margins in Q2. Final approval by the credit committee.

Chips under the answer: `Show bank-statement trend` · `Compare to sector` · `What happens on default?`

Footnote: `Illustrative analysis. AI supports, and never replaces, the credit committee's decision.`

---

## 4C. Grow fixed-income wealth (`#grow`)

```html
<h2><em>Grow</em> fixed-income wealth</h2>
<p class="lead-b">Income you can plan around.</p>
<p>Spread your money across dozens of businesses in a few taps. Auto-Invest reinvests repayments for you, so your capital keeps working.</p>
```

Mockup: portfolio dashboard (replaces the S&P 500 and crypto charts)

| Tile | Value | Sub-label |
|---|---|---|
| Portfolio value | AED 104,860 | +AED 4,860 profit received |
| Weighted avg. yield | 13.2% | Target, net of fees |
| Active notes | 14 | Across 11 businesses |
| Monthly cash flow | AED 2,310 | Principal AED 1,210 · Profit AED 1,100 |
| Next repayment | 3 Jan · AED 412 | Dubai Logistics Co. |
| Auto-Invest | On | Tier A–B · max AED 5,000 per note |

Diversification donut, by risk tier: `Tier A 58%` · `Tier B 34%` · `Tier C 8%`
Diversification bars, by sector: `Logistics 24%` · `Healthcare 18%` · `Food & trading 17%` · `Construction services 14%` · `Tech 15%` · `Other 12%`
Status list: `13 on schedule` · `1 late (7 days)` · `0 in recovery`

Auto-Invest settings micro-copy:
- Toggle: `Reinvest repayments automatically`
- Field labels: `Risk tiers` · `Max per note` · `Sharia-compliant only` · `Max term`
- Helper: `We spread every AED 1,000 or more across at least 10 notes.`

Footnote: `Illustrative portfolio. Yields are targets and not guaranteed.`

---

## 4D. Forecast compounding returns

```html
<h2 class="fc-h"><em>Forecast</em> compounding returns</h2>
<p>See what reinvesting your monthly repayments could add up to.</p>
```

Mockup: calculator

| Control | Default | Range |
|---|---|---|
| Initial investment | AED 50,000 | AED 1,000 – AED 5,000,000 |
| Monthly top-up | AED 0 | AED 0 – AED 50,000 |
| Target net yield | 12.35% | 8% – 16% |
| Years | 5 | 1 – 10 |
| Reinvest repayments | On | On / Off |

Result line: `AED 50,000 → AED 92,400 in 5 years`
Sub-result: `AED 42,400 projected profit · with reinvestment on`
Compare line (reinvest off): `Without reinvesting: AED 80,875`
Chart legend: `With Auto-Invest` · `Without reinvesting` · `Principal`
Disclaimer under the chart:
> Hypothetical projection at a constant 12.35% net yield, reinvested monthly, before defaults and taxes. Actual returns will vary and you may lose money.

(Check: 50,000 × (1 + 0.1235/12)^60 ≈ 92,420. Without reinvesting, 50,000 + 5 × 12.35% × 50,000 = 80,875.)

---

## 5. For businesses (replaces the Couples section, anchor `#businesses`)

```html
<span class="eyebrow">For businesses</span>
<h2><em>Grow</em> on your terms</h2>
<p class="lead-b">Working capital in as little as 48 hours.</p>
<p>Borrow AED 100K to AED 2M without pledging property. Mainland and Free Zone businesses with 12+ months of trading can apply online in 15 minutes.</p>
<a class="btn btn-light" data-waitlist="sme" data-role="sme">Apply for Funding</a>
```

Three benefit cards:

| Title | Body |
|---|---|
| Fast decisions | Connect your bank account and upload VAT returns. Get a decision in as little as 48 hours. |
| No property collateral | Unsecured working capital and invoice finance. Personal guarantees may apply. |
| Sharia-compliant options | Murabaha financing for inventory and equipment, with a clear fixed profit rate. |

Eligibility checklist:
- UAE trade licence (Mainland or Free Zone)
- 12+ months of trading history
- AED 1M+ annual revenue
- Corporate UAE bank account
- VAT registration (if applicable)

Mockup: funding offer card

| Label | Value |
|---|---|
| Title | Your offer · Al Noor Interiors LLC |
| Amount | AED 400,000 |
| Term | 12 months |
| Profit rate | 1.25% per month (flat) |
| Monthly repayment | AED 38,333 |
| Fees | 2% arrangement fee, deducted at payout |
| Funds in | Within 2 business days of funding |
| Buttons | `Accept offer` · `Adjust amount` |
| Footnote | Illustrative offer. Final terms depend on credit review. |

---

## 6. Roadmap (`#roadmap`)

```html
<span class="eyebrow">Roadmap</span>
<h2><em>Where</em> we're headed</h2>
<p>We're building in public. Join early to help shape the marketplace.</p>
```

| Phase | Title | Body |
|---|---|---|
| Now | Private beta | Waitlist, investor and SME interviews, credit model testing |
| Next | Authorisation | Regulatory application, client money accounts, Sharia board appointment |
| Then | First notes | First invoice and working-capital notes, for invited investors |
| Later | Auto-Invest and secondary market | Automatic diversification, plus early exit by selling notes to other investors |

---

## 7. Testimonials

```html
<h2><em>Hear</em> from early testers</h2>
```

| Name | Role | Quote |
|---|---|---|
| Mariam Al Suwaidi | Retail investor, Dubai | "I wanted my savings working in the UAE economy, not sitting in a deposit. Seeing exactly which business I'm funding makes the difference." |
| Rashid Khan | Founder, freight forwarder, JAFZA | "Banks wanted property as security and three months of paperwork. Here I uploaded my statements and had an answer the same week." |
| Aisha Rahman | Family office analyst, Abu Dhabi | "The credit write-ups are the kind we'd prepare internally. Tiering and recovery terms are spelled out, not buried." |

Footnote: `Illustrative quotes from beta interviews. Names and details changed.`

---

## 8. For investors in Net Worth (`#investors`)

```html
<span class="eyebrow">For investors</span>
<h3>We're raising our first round.</h3>
<p>The UAE has over 550,000 SMEs, and most of them can't get the bank credit they need. We're building the marketplace that funds them. Request our deck.</p>
<a class="btn" data-waitlist="investors" data-role="partner">Request the deck</a>
```

(Before publishing, check the SME count and the credit-gap claim against a current source such as the UAE Ministry of Economy.)

---

## 9. FAQ (`#faq`)

```html
<h2><em>Answers</em> to your questions</h2>
<p class="sub">Can't find what you need? Email hello@networth.ae</p>
```

**What's the minimum investment?**
AED 1,000 per note. We recommend spreading at least AED 10,000 across 10 or more notes to reduce the impact of any single default.

**Who can invest?**
UAE residents aged 21+ with a valid Emirates ID, and international investors who pass identity checks. Retail investors may face annual limits under UAE crowdfunding rules. Accredited and institutional investors can invest larger amounts.

**How are businesses vetted?**
Every applicant goes through identity and licence checks, a review of 24 months of bank statements and VAT returns, an AI-assisted credit score and a credit committee review. Fewer than 1 in 10 applicants are listed.

**What happens if a business doesn't repay?**
We contact the business on the first missed payment and agree a recovery plan. If that fails, we enforce any personal guarantees and assigned receivables on investors' behalf, and can take legal action through UAE courts. Recoveries are paid back to investors in proportion to their share. You can still lose some or all of your money.

**Where is my money held?**
In segregated client money accounts with a UAE bank, kept separate from Net Worth's own funds. If Net Worth stopped operating, those funds and your notes would not be part of our assets.

**Do you offer Sharia-compliant investments?**
Yes. Many notes use Murabaha structures, where the business repays a fixed, pre-agreed profit instead of interest. They are marked "Sharia-compliant" on each listing and reviewed by an independent Sharia supervisory board.

**Can I withdraw early?**
Notes are held until they mature. We plan to launch a secondary market where you can sell notes to other investors, but a buyer isn't guaranteed.

**How do I get paid?**
Monthly repayments of principal and profit land in your Net Worth wallet. Reinvest them automatically or withdraw to any UAE bank account at no charge.

**What does Net Worth charge?**
Investors pay no fee to invest. We charge businesses an arrangement fee and take a service fee from the interest or profit before it reaches you. Target returns shown are already net of that service fee.

---

## 10. Join section and waitlist modal

Join section (`#download`):
```html
<h2 class="dl-h"><em>Join</em> Net Worth</h2>
<p>Invest from AED 1,000 or apply for funding. Early members get first access to new notes.</p>
<a class="btn btn-light" data-waitlist="join" data-role="retail">Start Investing →</a>
<a class="btn" data-waitlist="join-sme" data-role="sme">Apply for Funding</a>
```

Waitlist modal (`#wl`):
```html
<span class="eyebrow">Private beta · Step 1 of 2</span>
<h3 id="wlTitle"><em>Request</em> access</h3>
<p class="muted">Takes 10 seconds. Next, an optional 2-minute survey moves you up 100 spots.</p>
<label for="wlEmail">Email</label>
<input id="wlEmail" type="email" placeholder="you@company.ae">
<label for="wlName">Name (optional)</label>
<input id="wlName" placeholder="Mariam">
<label for="wlRole">I'm joining as</label>
<select id="wlRole" name="role">
  <option value="retail">UAE Retail Investor</option>
  <option value="accredited">Accredited / High-Net-Worth Investor</option>
  <option value="institutional">Institutional / Family Office</option>
  <option value="sme">UAE SME Seeking Funding</option>
  <option value="partner">Venture / Strategic Partner</option>
</select>
<label for="wlPlat">Where you'd use it most</label>
<select id="wlPlat"><option>Web</option><option>iPhone</option><option>Android</option></select>
<button type="submit">Continue</button>
```

Extra fields when `sme` is selected (replaces the employer fields):
- Title: `<em>Apply</em> for funding`
- Sub: `Tell us about your business. We'll be in touch within 2 business days.`
- `Company name` (placeholder: `Al Noor Interiors LLC`)
- `Funding needed` options: `AED 100K–250K` · `AED 250K–500K` · `AED 500K–1M` · `AED 1M–2M`
- `Message (optional)` placeholder: `What would you use the funding for?`
- Button: `Request a callback`

Extra fields when `institutional` or `partner` is selected (replaces the investor fields):
- Title: `<em>Partner</em> with us`
- `Firm` (placeholder: `Gulf Capital Partners`)
- `Allocation or check size` options: `Under AED 1M` · `AED 1M–5M` · `AED 5M–25M` · `AED 25M+`
- Button: `Request the deck`

Success screen:
- `You're on the list`
- `Want to move up the line? Share your invite link.`
- Survey offer: `Move up 100 spots` / `Answer 2 minutes of questions that decide which notes we list first.` / `Shape Net Worth →`

Error text: `Please enter a valid email.` · `Something went wrong. Try again or email hello@networth.ae.`

---

## 11. Footer and regulatory disclaimer

Newsletter block:
- Title: `The Brief`
- Body: `A short monthly note on UAE SME credit, yields and how the marketplace is performing.`

Footer columns:

| Column | Links |
|---|---|
| Invest | For Investors · How It Works · Auto-Invest · Risk tiers |
| Borrow | For Businesses · Eligibility · Murabaha financing |
| Company | About · Careers · Investors · Press |
| Trust | Sharia & Compliance · Risk warning · Complaints · Privacy · Terms |

Copyright line: `© 2026 Net Worth. Dubai, United Arab Emirates.`

Regulatory disclaimer (replaces the full current US paragraph):

> **Important information.** Net Worth is a pre-launch platform and is applying for authorisation to operate a loan-based crowdfunding platform in the United Arab Emirates. Net Worth is not yet licensed by any UAE financial regulator, does not offer investments to the public, and nothing on this website is an offer or solicitation to buy or sell any security or financial product.
>
> **Your capital is at risk.** Lending to small and medium-sized businesses carries a real risk of late payment and default, and you may lose some or all of the money you invest. Investments are illiquid: you may not be able to sell or withdraw before a note matures. Investments are not bank deposits and are not covered by any deposit protection or government guarantee.
>
> **Returns are not guaranteed.** Target and projected returns, yields and calculator results are illustrative, are not guarantees and do not reflect actual results. Past performance is not a reliable indicator of future results. Diversify across many notes and invest only what you can afford to lose.
>
> **Sharia compliance.** Sharia-compliant notes are structured to meet the guidance of an independent Sharia supervisory board. Investors should satisfy themselves that a product meets their own requirements.
>
> **Illustrations.** Businesses, deal listings, portfolio figures, credit analyses and testimonials shown on this website are illustrative and do not represent real offers, customers or results. Information is general, does not take your personal circumstances into account and is not financial, tax, legal or Sharia advice.

Short version for the hero and cards: `Pre-launch. Capital at risk. Target returns not guaranteed.`

---

## 12. Page metadata

```html
<title>Net Worth — UAE SME debt marketplace · Private beta</title>
<meta name="description" content="Lend to vetted UAE SMEs from AED 1,000. Target 10–16% net annual returns paid monthly, with Sharia-compliant options. Private beta.">
<meta property="og:title" content="Net Worth — Own your yield">
<meta property="og:description" content="Fixed-income notes from vetted UAE businesses. From AED 1,000. Capital at risk.">
<html lang="en" dir="ltr">
```

---

## 13. Follow-up changes in code

Applying this copy also means changing the following:

1. **Waitlist roles:** update `KIND` and the role map in `assets/site.js` for `retail`, `accredited`, `institutional`, `sme` and `partner`, and update `#wlRole` on all 14 pages.
2. **Wix form:** the Wix waitlist form only accepts the old role values. Add the new options in Wix or map them before submitting.
3. **Survey:** `assets/survey.js` segments and questions assume a budgeting app. Replace them with investor questions (ticket size, target yield, Sharia preference, liquidity needs) and SME questions (funding need, use of funds, current lenders, speed vs. cost).
4. **Other pages:** `spending.html`, `investing.html`, `forecasting.html`, `couples.html` and `employers.html` describe the old product. Retire or redirect them, or rewrite them as For Investors, For Businesses, How It Works and Sharia & Compliance.
5. **Legal pages:** `disclosures.html`, `terms.html` and `privacy.html` need UAE versions (UAE PDPL instead of US privacy law). Have UAE counsel review all of them before launch.
6. **Web app preview:** `design/webapp-preview.html` and the published artifact still show the budgeting product.
