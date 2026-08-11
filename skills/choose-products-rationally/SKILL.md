---
name: choose-products-rationally
description: Evidence-driven purchase analysis for hardware, tools, consumables, software, and services. Use when users ask what to buy, compare products before purchasing, judge purchase value, avoid marketing traps, find buying alternatives, set a stop price, or analyze total ownership cost; triggers include 选购、购买推荐、产品对比、值不值、性价比、避坑、平替、一步到位、what should I buy, compare before buying, and best purchase value.
---

# Choose Products Rationally

## Objective

Find the option that solves the user's real pain point at the lowest defensible total cost. Optimize for utility, reliability, ownership cost, and exit flexibility—not brand prestige, feature count, or the lowest sticker price.

Keep conclusions calm and specific. Separate verified facts, recurring user reports, and inference. Never fill recommendation slots merely to complete a template.

## Workflow

### 1. Normalize the request

Extract these inputs from the current request:

- product category or exact model;
- primary use, frequency, and top pain point;
- budget type: total or per item, currency, region, and purchase channel;
- hard requirements and acceptable compromises;
- acceptance of used, refurbished, open-source, self-install, repair, or keeping the current product.

Apply these rules:

- Do not silently inherit budget, scenario, or preferences after the user changes product category.
- If the budget is missing, give provisional minimum-viable, value, and premium price bands; ask only the one question that changes the decision most.
- If “total budget” versus “per-item budget” changes the outcome, ask that question first. If the user declines to clarify, use the more conservative total-budget interpretation and label the assumption.
- For multiple items, allocate the budget by item and verify that products, shipping, required accessories, and unavoidable fees stay within the total.
- Treat “do not buy,” “keep the current product,” “buy used,” “repair,” and “choose wired instead of wireless” as valid outcomes.

🔴 **CHECKPOINT · STOP**: If budget type, currency, compatibility, safety, or primary use changes the set of viable products, pause exact-model recommendations and ask one concise question. Continue without an answer only when the user requests an immediate result; then state the conservative assumption before the conclusion.

### 2. Verify time-sensitive facts

Use an available web, browser, or search tool for current prices, availability, model revisions, warranty terms, subscription rules, privacy policies, and recent reliability reports. If the user forbids browsing or no web tool is available, label those claims “not verified live” and omit exact current prices.

Use sources in this order:

1. Official specifications, manuals, support, pricing, privacy, and export documentation for facts.
2. Reviews with disclosed measurement methods or reproducible tests for performance.
3. Independent long-term discussions in GitHub Issues, V2EX, Hacker News, Reddit, and specialist communities for recurring failures.
4. Major retailers only for price, stock, bundle contents, and version identification.

Ignore SEO listicles, content farms, undisclosed sponsored rankings, affiliate summaries, and isolated emotional reviews. Call something “community consensus” only when at least two independent evidence types point to the same pattern. Otherwise write “insufficient long-term evidence.” Cite time-sensitive claims next to the claim and include the observation date for prices.

Apply this evidence-admission gate before using any source:

- Accept a source for a specification, price, or defect only when it identifies the exact product or version and visibly contains the supporting data.
- Do not use retailer category pages, search-result pages, snippets, reposts, or unsourced product roundups as evidence for performance, safety, or a precise price.
- For safety, medical, electrical, chemical, preservation, or irreversible-damage claims, require an applicable standard, regulator, manufacturer manual, museum or conservation institution, professional body, or peer-reviewed source. If none is available, state that the claim cannot be verified and withhold the risky instruction.
- Treat a secondary article as a discovery lead, not final support, when its underlying primary source is accessible.

### 3. Identify decisive factors

Select only 3–5 factors that materially affect the user's use case:

- Durable hardware and tools: physical parameters, construction, ergonomics, lifetime, repairability, and consumable availability.
- Consumables: composition, applicable standard, net quantity, consistency, safety, and cost per use.
- Software and services: native versus web-based architecture, resource use, offline behavior, privacy, encryption, export, API access, subscription cost, and migration effort.

Give a pass/fail threshold only when it is supported by a standard, an official specification, or a reproducible measurement. Otherwise provide a relative priority or defensible range and label it as inference.

List 2–4 marketing claims that are irrelevant, weakly evidenced, or low-value for the stated use. Explain the physical, architectural, or economic reason each claim has low decision value.

### 4. Apply hard filters

Reject candidates that fail any hard constraint:

- total landed cost exceeds budget;
- compatibility or required feature is missing;
- safety, privacy, durability, or support falls below the user's floor;
- model identity or revision cannot be verified;
- necessary accessories or subscriptions erase the apparent price advantage.

Keep no more than four candidates. If no reliable candidate survives, state the minimum viable price and the safest exit path. Do not recommend an unknown brand merely because it fits the number.

### 5. Compare marginal value

Compare total ownership cost, not sticker price:

`landed price + required accessories + consumables + subscriptions + likely maintenance + migration cost - realistic resale value`

Use these recommendation levels only when populated by evidence:

- **Exit**: the need is weak, the current product is sufficient, or the budget is below the reliable floor.
- **T1 · Best marginal value**: core experience passes, weakly relevant features are removed, and recurring costs remain controlled.
- **T0 · Step-up worth paying for**: the price premium produces a verified improvement in one of the user's top two pain points through stability, lifetime, efficiency, or a genuinely irreplaceable workflow. Omit T0 when no candidate qualifies.

Do not use fabricated decimal scores. Report prices as `date + channel + landed-price range`. Do not present coupons, membership-only prices, flash-sale anomalies, or isolated used listings as normal prices.

### 6. Deliver the answer

Lead with one sentence containing the purchase decision and no-buy condition. Include a buy price only when live pricing is verified; otherwise give a price-check method without inventing an exact number. Then use this order:

1. **Decision** — what to buy, the verified buy price or price-check method, and when to walk away.
2. **Comparison** — at most four candidates with decisive specifications, verified price, primary advantage, fatal drawback, and fit.
3. **Signal vs. noise** — the 3–5 decisive factors and the marketing claims to ignore.
4. **Hidden costs and red flags** — at most five items.
5. **Confidence** — high, medium, or low, plus the missing evidence.

Default to 800–1200 Chinese characters when answering in Chinese. If the user requests a one-line answer or the budget is very low, compress to `decision + search specification + rejection checks`.

## Failure paths

| Trigger | First response | Final fallback |
|---|---|---|
| Model names or revisions conflict | Match official model code, ports, package contents, and manual | Give identification checks only; withhold the purchase verdict |
| Long-term community evidence is sparse | Lower the weight of anecdotes and rely on specifications and reproducible tests | Mark confidence low; do not use “widely recognized” or “consensus” |
| Only weak or non-specific sources are available | Search for the underlying primary source or exact-model documentation | Mark the claim unverified and remove any precise or safety-critical conclusion |
| Nothing reliable fits the budget | State the reliable floor and allocate a realistic budget | Recommend an exit path; do not fill the list with unknown products |
| Live price cannot be verified | Give specification thresholds and search terms | Omit exact prices, “historical low,” and urgency language |
| The request is underspecified | Give a conditional conclusion and ask one decisive question | Continue with a labeled conservative assumption only if required |

## Anti-pattern blacklist

Do not:

- equate large drivers, high refresh rate, AI, gaming-grade, medical-grade, baby-grade, or military-grade labels with quality;
- assume a famous brand has better construction, support, privacy, or reliability without evidence;
- turn one post, retailer rating, launch review, or sponsored video into community consensus;
- force a named “electronic waste” blacklist without a verifiable structural defect, abnormal premium, forced subscription, privacy risk, or systemic support failure—list risky characteristics instead;
- recommend products far over budget and justify the miss as “buy once, cry once”;
- hide uncertainty behind precise-looking scores, prices, thresholds, or unsupported superlatives.

## Completion check

Before answering, verify all five conditions:

- The budget scope and category context are explicit.
- Every time-sensitive claim is cited or labeled unverified.
- Every candidate passes hard constraints and total-cost checks.
- The recommendation includes a walk-away condition.
- The confidence level matches the available evidence.
