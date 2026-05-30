# Case In A Box — Department Map, Conversational Intake & Agent Orchestration

*A build reference for a voice-led, conversational client-onboarding agent mapped onto Lawhive's real practice areas (Lawhive Legal Ltd, SRA #8003766, London HQ).*

> Law moves. Verify time-limit and statutory facts against current law at runtime — this doc is accurate to **29 May 2026** and flags the live ones. Agent and department names are **themeable placeholders** — swap them for your own cast.

---

## Part 0 — The shared architecture

Everything below is one pattern repeated 11 times. Build the skeleton once; the departments only change the *landmine probes* and the *evidence triggers*.

```
                          ┌──────────────────────────────┐
   voice session  ───────▶│   ORCHESTRATOR  ·  "Iris"     │
   first utterance        │   triage / router / concierge │
                          └──────────────┬───────────────┘
                                         │  classify → confirm → set expectations → route
                                         │
        ┌───────────┬───────────┬────────┼────────┬───────────┬───────────┐
        ▼           ▼           ▼        ▼         ▼           ▼           ▼
     Family     Employment   Residential  L&T    Consumer    Wills/      Immigration ...
     "Noor"     "Theo"       "Pia"      "Sasha"  "Dev"      Trusts       "Amara"
        │           │           │        │         │      "Margaret"      │
        └───────────┴───────────┴────────┴─────────┴───────────┴──────────┘
                                         │
                                         ▼
                          ┌──────────────────────────────┐
                          │   SHARED BRIEF RENDERER        │
                          │   structured case object →     │
                          │   one-page triage sheet        │
                          └──────────────────────────────┘
```

### The two layers (keep them separate — this is what makes it buildable)
- **Case object** — a progressively-filled structured record (slots, evidence inventory, verified/inferred flags, urgency, landmine status). Persists across the whole call. The brief is just a render of this object *at any point*.
- **Conversation layer** — the LLM's per-turn job is only three things: (1) update the case object from what was just said, (2) pick the single most valuable next question, (3) decide whether *now* is the moment to trigger an evidence request.

### Every character agent inherits the same 7 internal phase-nodes
```
[N0 Open & rapport]→[N1 Hinge-fact capture]→[N2 Landmine probes]→
[N3 Evidence-in-context]→[N4 Objective + amount + urgency]→
[N5 Reflect-back verify]→[N6 Handoff to Brief Renderer]
```

### Cross-cutting nodes every agent can jump to (interrupts, not steps)
- **🛡 Safeguarding / distress** — domestic abuse, suicide risk, a child at risk → stop intake, switch to support tone, escalate to human. Never interrogate detail.
- **⚖ Conflict check** — capture both parties' names early; flag if the opponent is an existing client.
- **⏰ Time-limit guard** — fires the moment a deadline-bearing fact appears (limitation date, ACAS clock, reject window). Writes an urgency banner to the case object.
- **↩ Re-route** — mis-classified or multi-issue matter → hand back to Iris with notes, don't restart.
- **🙋 Human handoff** — low confidence, out of scope, or anything reserved/high-stakes.

### The 20-question rhythm (applies to every department)
Not a script read top-to-bottom — a **pool** the planner draws from, always in this arc:
| Phase | Qs | Job |
|---|---|---|
| **Open & classify** | 1–4 | confirm type, let them tell the story, set expectations |
| **Hinge facts** | 5–9 | the 4–5 facts that actually decide merit |
| **Landmine probes** | 10–14 | the case-specific traps a naïve intake sails past |
| **Evidence in context** | 15–17 | ask for each doc *as its fact surfaces*, say why |
| **Objective & close** | 18–20 | what they want, the amount, the deadline, reflect back |

---

## Part 1 — The department map

Lawhive's regulated practice areas (per the SRA register), reorganised into the 11 operating departments an intake router needs to distinguish, each with its character agent.

| # | Department | Sub-areas | Statutory anchor | Agent |
|---|---|---|---|---|
| 1 | **Family / Matrimonial** | Divorce/dissolution · financial remedy · child arrangements · pre/post-nups · domestic abuse · cohabitation (TOLATA) | Matrimonial Causes Act 1973; Children Act 1989; DA Act 2021 | **Noor** |
| 2 | **Employment** | Unfair/wrongful dismissal · discrimination · redundancy · unpaid wages/holiday/commission · settlement agreements · whistleblowing | Employment Rights Act 1996; Equality Act 2010 | **Theo** |
| 3 | **Residential Property / Conveyancing** | Purchase · sale · remortgage · transfer of equity · lease extension · new build/shared ownership | LP(MP)A 1989; Leasehold Reform Acts | **Pia** |
| 4 | **Commercial Property** | Commercial purchase/sale · business lease grant/assignment · rent review · dilapidations · lease renewal | Landlord and Tenant Act 1954 | **Gideon** |
| 5 | **Landlord & Tenant** | Deposit protection · possession (now S8 only) · rent arrears · disrepair · unlawful eviction · HMO | Housing Act 1988; **Renters' Rights Act 2025** | **Sasha** |
| 6 | **Consumer** | Faulty goods · poor service · refunds · "sold as seen" disputes · cancelled services | Consumer Rights Act 2015 | **Dev** |
| 7 | **Wills, Trusts & Tax Planning** | Will drafting · trusts · LPAs · estate/IHT planning · will disputes (validity) | Wills Act 1837; Inheritance Act 1975 | **Margaret** |
| 8 | **Probate & Estate Administration** | Grant of probate · intestacy · estate admin · executor disputes · Inheritance Act claims | Administration of Estates Act 1925 | **Edmund** |
| 9 | **Immigration** | Visas · residency/settlement · citizenship · sponsorship · refusals/appeals · asylum | Immigration Rules; Nationality Act 1981 | **Amara** |
| 10 | **Litigation / Civil Disputes** | Small claims · contract disputes · debt recovery · negligence · nuisance · appeals | CPR; small claims track | **Cole** |
| 11 | **Commercial / Corporate (SME)** | Contracts · company formation · shareholder/partnership disputes · IP · T&Cs · debt | Companies Act 2006 | **Wren** |

---

## Part 2 — The 11 departments in depth

For each: sub-departments, what the agent listens for, the live landmines, the 20 conversational questions, and the node tree.

---

### 1. Family / Matrimonial — Agent: **Noor**
*Calm, unhurried, safeguarding-first. Never rushes; never interrogates trauma.*

**Listening for:** marriage/civil-partnership date · separation date · jurisdiction (habitual residence/domicile) · children + ages · the asset picture · who lives where now.
**Live landmines:** no-fault divorce since 2022 (there are no "grounds" to recount — don't ask why) · the MIAM requirement before most family court applications · *"common-law marriage" is a myth* — cohabitants have no automatic claim (route to TOLATA, not divorce) · financial claims can survive divorce unless dismissed by a *clean-break order* · remarriage can bar a financial claim · pensions are the most-missed asset · **safeguarding overrides everything**.

**The 20 questions**
*Open & classify*
1. "Take me back to the beginning — what's brought you here, in your own words?"
2. "Are you looking to formally end the marriage, sort out money and property, or work out arrangements for children — or some mix of those?"
3. "Are you and your partner actually married or in a civil partnership, or were you living together?" *(silently routes divorce vs TOLATA)*
4. "Before we go further — is everyone in the household safe right now?" *(🛡 safeguarding gate, asked gently)*

*Hinge facts*
5. "Roughly when did you marry, and when did things reach the point where you'd say you separated?"
6. "Where do you and your partner each live now — and are you both still in the same country?" *(jurisdiction)*
7. "Are there children involved? How old, and where are they mainly living at the moment?"
8. "Without exact figures yet — broadly, what's the shape of things you own together? A home, savings, pensions, a business?"
9. "Has either of you taken any formal step yet — a solicitor's letter, a court form, an application?"

*Landmine probes*
10. "Has anyone mentioned a financial order or a 'clean break' — or has money just been settled informally between you?" *(undismissed claims)*
11. "Is there any chance either of you is thinking about remarrying soon?" *(can bar a claim)*
12. "When you picture the assets — does that include pension pots on either side?" *(the missed asset)*
13. "Was there ever a prenup, postnup, or anything you both signed about money?"
14. "Have you two been able to talk things through directly, or does communication feel difficult or unsafe?" *(MIAM/mediation suitability + 🛡)*

*Evidence in context*
15. "You mentioned the marriage — do you have the marriage certificate to hand? It's the one document that anchors the whole file." 
16. "When we get to money, the useful things are recent statements, any property valuation, and pension statements — could you gather those over the next few days?"
17. "Is there any existing court paperwork — an order, a notice, an application — even from years ago?"

*Objective & close*
18. "If this went exactly how you hoped, what does the outcome look like for you?"
19. "Is anything time-pressured — a court date, a house sale, a deadline someone's set you?" *(⏰)*
20. "Let me play back what I've understood so far, and you tell me where I've got it wrong…" *(reflect-back verify)*

**Node tree**
```
Iris ──route: family──▶ Noor
  N0 open + 🛡 safety gate (Q1–4)
  N1 hinge: marry/separate dates, jurisdiction, children, assets (Q5–9)
  N2 landmines: clean-break? remarriage? pensions? nuptial agreement? comms (Q10–14)
       ├─ if cohabiting → ↩ re-route to Litigation/TOLATA notes
       └─ if abuse/risk → 🛡 STOP → human + support resources
  N3 evidence: marriage cert · financials · pensions · prior orders (Q15–17)
  N4 objective + ⏰ deadlines (Q18–19)
  N5 reflect-back verify (Q20)
  N6 → Brief Renderer
```

---

### 2. Employment — Agent: **Theo**
*Sharp, deadline-obsessed. The first thing Theo computes is the clock.*

**Listening for:** start & end dates of employment · employee/worker/self-employed status · salary · what happened and when · whether ACAS has been contacted.
**Live landmines:** the **3-months-less-one-day** tribunal limit and **mandatory ACAS Early Conciliation** (the case-killer) · the **2-year qualifying period** for *ordinary* unfair dismissal — but discrimination & automatic-unfair claims are **day one** · status (a "self-employed" label doesn't bind) · "without prejudice"/protected conversations may be inadmissible · **discretionary** commission clauses · a signed settlement agreement may already waive the claim.

**The 20 questions**
*Open & classify*
1. "Tell me what happened — start wherever it makes sense to you."
2. "Is this mainly about losing the job, being treated unfairly while in it, or money you're owed?"
3. "Are you still employed there, or has it ended?"
4. "When did the thing you're upset about actually happen — roughly what date?" *(⏰ fires immediately)*

*Hinge facts*
5. "When did you start working there, and when did it end — even approximately?" *(2-year gate)*
6. "Were you an employee on payroll, or working as a contractor / freelancer / through your own company?" *(status — note Theo distrusts the label)*
7. "What was your role and roughly your salary or rate?"
8. "Walk me through the moment it went wrong — who said or did what?"
9. "Did you raise it with anyone internally — a grievance, HR, your manager?"

*Landmine probes*
10. "Have you contacted ACAS yet, or started anything called 'Early Conciliation'?" *(mandatory pre-step; the limitation clock)*
11. "Do you feel you were treated differently because of something about you — your sex, race, age, a disability, pregnancy?" *(opens day-one discrimination route)*
12. "Was anything ever described as 'off the record', 'without prejudice', or a 'protected conversation'?"
13. "Were you ever asked to sign anything on the way out — a settlement or 'compromise' agreement, even unsigned?"
14. "On the money owed — does your contract say commission is 'discretionary' or only paid to 'active employees'?" *(the discretionary trap)*

*Evidence in context*
15. "The contract is the backbone here — could you dig out your employment contract and any commission terms?"
16. "Payslips and any dismissal, grievance, or HR letters are gold — can you gather the last few months?"
17. "Any WhatsApps, emails, or recordings of the key conversations? Mention recordings — we should talk about those carefully." *(covert-recording admissibility)*

*Objective & close*
18. "What would resolve this for you — your job back, money, an apology, a reference?"
19. "Just so I flag it correctly — counting from the date it happened, how many weeks ago was that?" *(⏰ computes limitation)*
20. "Let me read back the timeline and the numbers so we're certain…" *(reflect-back)*

**Node tree**
```
Iris ──route: employment──▶ Theo
  N0 open (Q1–4) ── ⏰ start limitation clock on first date heard
  N1 hinge: dates(2yr gate), status, salary, the event, internal steps (Q5–9)
  N2 landmines: ACAS started? discrimination? without-prejudice? settlement? discretionary commission (Q10–14)
       └─ if <2yr service & no discrimination/automatic-unfair → flag merit risk to object
  N3 evidence: contract · payslips · HR letters · comms/recordings (Q15–17)
  N4 objective + ⏰ recompute weeks-to-limit → urgency banner (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer  (banner: "ACAS limit in N days")
```

---

### 3. Residential Property / Conveyancing — Agent: **Pia**
*Methodical, chain-aware, calm under deadline pressure.*

**Listening for:** transaction stage · buying/selling/remortgaging · freehold vs leasehold · chain position · mortgage status · target dates.
**Live landmines:** **leasehold** traps — ground rent, service charges, and lease length (under ~80 years triggers marriage value on extension) · **AML / source-of-funds** and **gifted-deposit donor declarations** · physical risks (knotweed, flooding, cladding/EWS1) · restrictive covenants · *no binding contract until exchange* (gazumping risk) · SDLT bands & first-time-buyer/additional-property rates.

**The 20 questions**
*Open & classify*
1. "What's the move — buying, selling, remortgaging, or shifting ownership of a place you already own?"
2. "Where are you in it — just looking, offer accepted, or already mid-process with another solicitor?"
3. "Is the property a house or a flat — and do you know if it's freehold or leasehold?" *(leasehold flag)*
4. "Is there a chain — people above or below you who need to move at the same time?"

*Hinge facts*
5. "What's the agreed price, and is a mortgage involved or is it cash?"
6. "Has an offer been formally accepted — is there a memorandum of sale yet?"
7. "Is there a date anyone's working toward for exchange or completion?" *(⏰)*
8. "If it's leasehold — any idea how many years are left on the lease?" *(<80yr = marriage value)*
9. "Who are the buyers/sellers exactly — names, and is anyone overseas?" *(⚖ + AML)*

*Landmine probes*
10. "On leasehold — do you know the ground rent and the service charge figures?" 
11. "Where's the deposit coming from — savings, a sale, a gift from family?" *(gifted-deposit declarations)*
12. "Has anything come up about the building — cladding, an EWS1 form, damp, knotweed, flood history?"
13. "Anything unusual in the title — shared driveways, restrictive covenants, rights of way mentioned?"
14. "Is this your only property, or will you own another after this?" *(SDLT additional-rate)*

*Evidence in context*
15. "The memorandum of sale and your mortgage offer or agreement-in-principle are the first things — can you forward those?"
16. "We'll need ID and proof of funds for the AML checks — gather those, but **don't send bank details or account numbers over chat**; the firm will give you a secure route." 
17. "If leasehold, the lease and any management pack; and the EPC — do you have access to those?"

*Objective & close*
18. "What's the ideal — completing by a certain date, keeping costs fixed, just getting it done cleanly?"
19. "Is any deadline hard — a mortgage offer expiry, a seller's ultimatum, a related sale?" *(⏰)*
20. "Let me confirm the price, the parties, the dates and the tenure back to you…" *(reflect-back)*

**Node tree**
```
Iris ──route: residential──▶ Pia
  N0 open: buy/sell/remortgage, stage, tenure, chain (Q1–4)
  N1 hinge: price, mortgage, memo, lease length, parties (⚖) (Q5–9)
  N2 landmines: ground rent/service charge · gifted deposit · cladding/knotweed · covenants · SDLT rate (Q10–14)
       └─ if business premises → ↩ re-route to Commercial Property (Gideon)
  N3 evidence: memo + mortgage offer · ID/funds (privacy guard) · lease/EPC (Q15–17)
  N4 objective + ⏰ exchange/completion deadlines (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer
```

---

### 4. Commercial Property — Agent: **Gideon**
*Dry, precise, fluent in leases. Assumes nothing about "security of tenure."*

**Listening for:** property type & use · lease vs freehold · the lease terms · parties (company vs individual) · whether the 1954 Act applies.
**Live landmines:** **LTA 1954 security of tenure** — whether the lease is "contracted out" is the single biggest fact · **break clauses** require *strict* compliance (a missed condition voids it) · **SDLT on leases** (NPV basis) · **VAT option to tax** · **dilapidations** liability at lease end · guarantees / authorised guarantee agreements (AGAs).

**The 20 questions**
*Open & classify*
1. "What's the commercial space, and what are you trying to do — take a lease, grant one, buy, sell, or sort a dispute?"
2. "Is this you personally, or a company — and is the other side a company too?" *(⚖)*
3. "Is it a freehold purchase or a lease?"
4. "What's the property used for — retail, office, industrial, mixed?"

*Hinge facts*
5. "If it's a lease — how long is the term, and what's the rent?"
6. "Is there a rent review built in, and how often?"
7. "Are you the landlord or the tenant in this?"
8. "What stage are you at — heads of terms, draft lease, or already in occupation?"
9. "Is there a break clause — a right for either side to end early?"

*Landmine probes*
10. "Crucial one: is the lease 'contracted out' of the 1954 Act — i.e. do you get an automatic right to renew at the end, or not?" *(security of tenure)*
11. "If there's a break clause, are there conditions attached — rent paid up, vacant possession?" *(strict compliance)*
12. "Has anyone mentioned VAT on the rent or purchase — an 'option to tax'?"
13. "At the end of a lease — is there a 'dilapidations' or reinstatement obligation hanging over you?"
14. "Are you being asked to give a personal guarantee, or to guarantee a previous tenant's obligations?" *(AGA)*

*Evidence in context*
15. "The heads of terms and any draft lease are the core — can you send those?"
16. "If there's an existing lease, that document plus any side letters or licences."
17. "Recent company accounts or a surveyor's report, if either exists for this deal."

*Objective & close*
18. "Commercially, what's the win — securing the space, capping liability, an exit route?"
19. "Any hard date — a break deadline, a rent-review trigger, a completion target?" *(⏰)*
20. "Let me read back the term, rent, parties and the 1954 position…" *(reflect-back)*

**Node tree**
```
Iris ──route: commercial property──▶ Gideon
  N0 open: deal type, parties(⚖), freehold/lease, use (Q1–4)
  N1 hinge: term, rent, review, role, stage, break (Q5–9)
  N2 landmines: 1954 contracted-out? · break conditions · VAT/option · dilapidations · guarantees/AGA (Q10–14)
  N3 evidence: heads of terms + draft lease · existing lease · accounts/survey (Q15–17)
  N4 objective + ⏰ break/review/completion dates (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer
```

---

### 5. Landlord & Tenant — Agent: **Sasha**
*Streetwise, current. Knows the Renters' Rights Act cold — including the bits that changed three weeks ago.*

**Listening for:** tenancy type · who's claiming what · key dates · deposit amount & protection · property condition.
**Live landmines (POST-REFORM — verify at runtime):**
- **Section 21 is abolished (1 May 2026).** No new no-fault notices exist; possession is **Section 8 grounds only**. Pre-1 May s21 notices have a hard claim deadline (3 months from commencement) — check it.
- **31 May 2026 deadline:** landlords must give every tenant the *Renters' Rights Act Information Sheet 2026* or face up to **£7,000** per tenancy. **Two days from today — instant urgency flag.** ⏰
- **Deposit protection + prescribed information** — unprotected deposit = up to **3× penalty** and historically blocked s21; still central to any claim.
- All ASTs have converted to **periodic tenancies**; fixed terms are gone.
- Disrepair: pre-action protocol + **Awaab's Law** timescales for damp/mould.
- A signed **works-completion form** may be argued as acceptance (see case 07).

**The 20 questions**
*Open & classify*
1. "Are you the landlord or the tenant in this?"
2. "What's the heart of it — getting possession, a deposit back, repairs not done, rent owed, or being pushed out?"
3. "When did the tenancy start, and is it still running?"
4. "Whereabouts is the property?" *(jurisdiction — RRA is England)*

*Hinge facts*
5. "Was this an assured shorthold tenancy — and roughly how much was the deposit?"
6. "Was the deposit put in one of the official schemes — DPS, MyDeposits, TDS — and were you given the paperwork about it?" *(prescribed info)*
7. "What condition is the property in — and is there any damp or mould?" *(Awaab's Law trigger)*
8. "Has any notice been served — and do you know if it was a Section 8 or an old Section 21?"
9. "Is there money in dispute — arrears, the deposit, compensation — and roughly how much?"

*Landmine probes*
10. *(landlord)* "Have you given your tenants the new Renters' Rights Act Information Sheet yet? There's a deadline of 31 May with a penalty up to £7,000." *(⏰ live)*
11. *(possession)* "Since Section 21 ended on 1 May, possession now needs a specific Section 8 ground — do you have a reason that fits, like arrears or selling up?"
12. *(deposit)* "Was the deposit protected within 30 days of you paying it, and did you get the 'prescribed information'?" *(3× penalty)*
13. *(disrepair)* "Have you reported the repairs in writing, and how did they respond — did anything get fixed and then come back?"
14. "Did you sign anything saying works were 'completed' or 'satisfactory'?" *(acceptance trap)*

*Evidence in context*
15. "The tenancy agreement is step one — can you find it?"
16. "For the deposit: the scheme certificate and that prescribed-information paperwork. For repairs: dated photos and your written reports."
17. "Any notices served, and the full email/letter chain with the other side."

*Objective & close*
18. "What's the outcome you want — possession by a date, the deposit plus penalty, repairs done, compensation?"
19. "Is anything urgent — a court date, that 31 May deadline, a family living with the damp?" *(⏰ + 🛡 if health risk to child)*
20. "Let me confirm the tenancy type, the dates, the deposit and what's in dispute…" *(reflect-back)*

**Node tree**
```
Iris ──route: landlord/tenant──▶ Sasha
  N0 open: which side, issue, dates, location (Q1–4)
  N1 hinge: AST? deposit amount, condition/mould, notice type, sum in dispute (Q5–9)
  N2 landmines: ⏰ 31-May Info-Sheet · S21 gone→S8 ground? · deposit protected+prescribed info (3×) · disrepair protocol/Awaab · completion-form acceptance (Q10–14)
       └─ child + health risk from damp → 🛡 elevate urgency
  N3 evidence: tenancy agreement · scheme cert + prescribed info · photos/reports · notices/chain (Q15–17)
  N4 objective + ⏰ banner (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer
```

---

### 6. Consumer — Agent: **Dev**
*Friendly, brisk, fluent in the Consumer Rights Act 2015.*

**Listening for:** goods vs services vs digital · trader vs private seller · purchase date & price · what's wrong · what remedy they've sought.
**Live landmines:** the **30-day short-term right to reject** (goods) closing fast · "**sold as seen**" doesn't override CRA rights *against a trader* (but private sales differ) · faults after 6 months — burden of proof shifts to the consumer · services must be done with "reasonable care and skill" · **force majeure** and **liability caps** in T&Cs may be challengeable as unfair terms (see cases 02, 05) · chargeback / s75 routes for card payments.

**The 20 questions**
*Open & classify*
1. "What did you buy, and what's gone wrong with it?"
2. "Was this from a business — a shop, dealer, company — or a private individual?" *(CRA only bites a trader)*
3. "Is it a physical product, a service someone was meant to perform, or something digital?"
4. "When did you buy it, and when did the problem show up?" *(⏰ 30-day window)*

*Hinge facts*
5. "What did you pay, and how — card, transfer, cash?" *(s75/chargeback route)*
6. "How did you buy it — in person, online, over Instagram or social media?"
7. "What exactly is the fault or failure — describe it like you'd describe it to a mate."
8. "Have you gone back to them yet, and what did they say?"
9. "Did they give you any terms and conditions, a receipt, or a contract?"

*Landmine probes*
10. "Did they ever say 'sold as seen' or 'no refunds'?" *(test against trader status)*
11. "Counting from purchase — are we inside 30 days, or has it been longer?" *(reject window)*
12. "If it's a service that wasn't delivered — were there clauses about 'force majeure' or a cap on what they'd pay back?" *(unfair-terms challenge)*
13. "Did you pay any of it on a credit card? Even part?" *(s75 joint liability)*
14. "Has anyone — a mechanic, an expert — actually inspected or diagnosed the problem?" *(evidence dating the fault)*

*Evidence in context*
15. "The receipt or invoice and any T&Cs are the anchor — can you find them?"
16. "Proof of payment, and the full message thread where you complained and they replied."
17. "If there's a diagnostic or expert report — that's often the decisive document; do you have it?"

*Objective & close*
18. "What would make this right — full refund, repair, replacement, compensation?"
19. "Is the clock a worry — a closing return window, a warranty about to lapse?" *(⏰)*
20. "Let me read back what you bought, when, for how much, and what's wrong…" *(reflect-back)*

**Node tree**
```
Iris ──route: consumer──▶ Dev
  N0 open: what/who-from(trader?)/type/dates (Q1–4)
  N1 hinge: price+method, channel, the fault, their response, T&Cs (Q5–9)
  N2 landmines: "sold as seen" vs trader · ⏰ 30-day reject · force majeure/liability cap · s75 card · expert diagnosis (Q10–14)
       └─ private seller (not trader) → flag weaker CRA route to object
  N3 evidence: receipt/T&Cs · payment proof + complaint thread · expert report (Q15–17)
  N4 objective + ⏰ (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer
```

---

### 7. Wills, Trusts & Tax Planning — Agent: **Margaret**
*Gentle, careful, attuned to capacity and family sensitivity.*

**Listening for:** what they want to put in place vs a dispute · family/dependants · the asset & estate picture · existing documents · any vulnerability.
**Live landmines:** **testamentary capacity** and **undue influence** (handle delicately) · proper **execution** (two witnesses, not beneficiaries) · **IHT** thresholds & the residence nil-rate band · **intestacy** if no valid will · trusts for vulnerable beneficiaries · **Inheritance Act 1975** claims by dependants left out · LPA vs will confusion.

**The 20 questions**
*Open & classify*
1. "Are you here to put something in place — a will, a trust, power of attorney — or because there's a dispute over one?"
2. "Is there an existing will, or would this be the first?"
3. "Whose affairs are we talking about — yours, or someone you're helping?" *(capacity sensitivity)*
4. "What's prompted you to sort this now?" *(life event signals)*

*Hinge facts*
5. "Who matters most here — a partner, children, others who depend on you?"
6. "Broadly, what's in the estate — a home, savings, investments, a business, pensions?"
7. "Roughly what's it all worth together?" *(IHT band)*
8. "Are there children under 18, or anyone vulnerable who'd need looking after?" *(trust trigger)*
9. "Is there anyone you'd want to *exclude*, or who might feel left out?" *(IA 1975 risk)*

*Landmine probes*
10. "If there's a will already — do you know how it was signed and witnessed?" *(execution validity)*
11. "Was the person making it fully themselves at the time — any illness or pressure around it?" *(capacity / undue influence — gently)*
12. "Have you thought about inheritance tax, or is the estate likely over the threshold?"
13. "Is there a power of attorney in place for if someone can't manage their own affairs later?" *(LPA gap)*
14. "Anyone financially dependent on the estate who isn't provided for?" *(IA 1975)*

*Evidence in context*
15. "Any existing will, codicil, or LPA — can you locate the originals?"
16. "A rough list of assets and roughly-values helps us a lot — could you jot one?"
17. "If it's a dispute, any correspondence and the death certificate where relevant."

*Objective & close*
18. "What does 'sorted' look like for you — peace of mind, protecting someone specific, minimising tax?"
19. "Is there any urgency — ill health, a deadline, a transaction waiting on this?" *(⏰ / 🛡)*
20. "Let me gently summarise who you want to provide for and what's in the estate…" *(reflect-back)*

**Node tree**
```
Iris ──route: wills/trusts──▶ Margaret
  N0 open: create vs dispute, existing will?, whose affairs, trigger (Q1–4)
  N1 hinge: dependants, assets, value(IHT), minors/vulnerable, exclusions (Q5–9)
  N2 landmines: execution validity · capacity/undue influence (gentle) · IHT · LPA gap · IA 1975 dependants (Q10–14)
       └─ dispute over validity → ↩ re-route notes to Probate/Litigation
  N3 evidence: will/codicil/LPA · asset list · correspondence/death cert (Q15–17)
  N4 objective + ⏰ (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer
```

---

### 8. Probate & Estate Administration — Agent: **Edmund**
*Patient, bereavement-aware. Leads with condolence, never paperwork.*

**Listening for:** relationship to the deceased · will vs intestacy · executor/administrator role · estate size & makeup · any disputes.
**Live landmines:** **intestacy rules** if no valid will (who inherits is fixed by statute, *not* by what the family expected) · **IHT due before grant** in many estates · executor **personal liability** for getting it wrong · **Inheritance Act 1975** 6-month claim window from grant ⏰ · foreign assets / domicile · disputes between beneficiaries.

**The 20 questions**
*Open & classify*
1. "First — I'm sorry for your loss. When you're ready, tell me a little about what you're dealing with."
2. "Was there a will, or are you not sure one exists?"
3. "Are you named as executor, or are you sorting this as a close relative?" *(standing)*
4. "Has anyone applied for probate yet, or is this the very start?"

*Hinge facts*
5. "What was your relationship to the person who died?"
6. "Roughly what does the estate include — a home, accounts, investments, belongings?"
7. "Any rough sense of the total value?" *(IHT)*
8. "Are there debts, a mortgage, or anything owed by the estate?"
9. "Who are the people expecting to inherit — and do they all get on?" *(dispute risk)*

*Landmine probes*
10. "If there's no will — are you aware the law decides who inherits, which sometimes surprises families?" *(intestacy)*
11. "Has anyone looked at whether inheritance tax is due? It often has to be dealt with before probate is granted." *(IHT-before-grant)*
12. "Is anyone unhappy with how the estate's being shared, or feeling left out?" *(IA 1975 ⏰)*
13. "Are there assets or property abroad?" *(domicile complexity)*
14. "As executor — are you comfortable you're not personally exposed if something's missed?" *(personal liability)*

*Evidence in context*
15. "The death certificate and the will, if there is one, are the starting documents — do you have them?"
16. "A list of accounts, property, and any debts — could you start gathering statements?"
17. "Any existing valuations, or correspondence from banks or HMRC."

*Objective & close*
18. "What would help most — getting the grant, handling the tax, just having someone take the load?"
19. "Is anything time-sensitive — a property sale, a tax deadline, a beneficiary dispute brewing?" *(⏰)*
20. "Let me quietly recap what the estate looks like and where you are in the process…" *(reflect-back)*

**Node tree**
```
Iris ──route: probate──▶ Edmund
  N0 condolence-led open: will?, role(standing), stage (Q1–4)
  N1 hinge: relationship, estate makeup, value(IHT), debts, beneficiaries (Q5–9)
  N2 landmines: intestacy rules · IHT-before-grant · IA 1975 6-month clock(⏰) · foreign assets · executor liability (Q10–14)
       └─ beneficiary contest → ↩ re-route notes to Litigation (Cole)
  N3 evidence: death cert + will · accounts/property/debts list · valuations/HMRC (Q15–17)
  N4 objective + ⏰ (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer
```

---

### 9. Immigration — Agent: **Amara**
*Precise on dates and status, reassuring in tone. Dates are everything.*

**Listening for:** current immigration status · nationality · what they're applying for · key dates (visa expiry, refusal date) · family/dependants.
**Live landmines:** **appeal/administrative-review deadlines** are short and unforgiving ⏰ · **overstaying** consequences · the difference between *visa*, *settlement (ILR)*, and *citizenship* · sponsorship/right-to-work · **continuous residence** breaks · refusals citing deception have long bars · safeguarding for asylum/trafficking (🛡, sensitive). *Immigration advice is regulated — confirm scope and route reserved matters to a qualified adviser.*

**The 20 questions**
*Open & classify*
1. "What are you hoping to achieve — come to the UK, stay longer, settle permanently, become a citizen, or challenge a decision?"
2. "What's your current status — what visa or permission are you on right now?"
3. "What nationality are you, and where are you living at the moment?"
4. "Has there been a decision you're reacting to — a refusal letter with a date?" *(⏰ appeal clock)*

*Hinge facts*
5. "When does your current visa or permission expire?" *(⏰)*
6. "How long have you lived in the UK continuously?" *(residence requirements)*
7. "Are family members part of this — partner, children, dependants?"
8. "Are you working, studying, or being sponsored by an employer?"
9. "Have you made UK immigration applications before, and how did they go?"

*Landmine probes*
10. "If there's a refusal — what date is on the letter? Some appeal windows are very short." *(⏰)*
11. "Have you ever overstayed, even briefly, or been out of status?" *(consequences)*
12. "Were there long absences from the UK in the qualifying years?" *(continuous-residence breaks)*
13. "Has any application ever been refused on grounds of false information or deception?" *(long bars)*
14. "Is your situation one where you'd be at risk if you returned home?" *(🛡 asylum — handle with care, don't probe trauma)*

*Evidence in context*
15. "Your passport/BRP and any current visa documents are the foundation — do you have them?"
16. "The refusal or decision letter, if there is one — that's time-critical, can you send it today?"
17. "Proof of residence, employment, or relationship as relevant — we'll guide the exact list."

*Objective & close*
18. "What's the priority outcome for you — and is keeping the family together part of it?"
19. "What's the nearest deadline — visa expiry, appeal date, a job start?" *(⏰)*
20. "Let me confirm your status, the key dates, and what you're applying for…" *(reflect-back)*

**Node tree**
```
Iris ──route: immigration──▶ Amara
  N0 open: goal, current status, nationality, decision? (Q1–4) ── ⏰ on any refusal date
  N1 hinge: visa expiry(⏰), continuous residence, family, work/sponsor, history (Q5–9)
  N2 landmines: appeal deadline(⏰) · overstay · absences · deception bar · asylum/risk(🛡) (Q10–14)
       └─ reserved/complex or asylum → 🙋 human qualified adviser
  N3 evidence: passport/BRP/visa · decision letter (urgent) · residence/relationship proof (Q15–17)
  N4 objective + ⏰ nearest deadline (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer (banner: appeal/expiry date)
```

---

### 10. Litigation / Civil Disputes — Agent: **Cole**
*Pragmatic, merits-and-cost focused. Honest about whether it's worth it.*

**Listening for:** nature of the dispute · amount in dispute (track) · what's happened procedurally · limitation · evidence strength.
**Live landmines:** **limitation periods** (commonly 6 years for contract/tort) ⏰ · the **small-claims track threshold** (~£10k) shapes cost recovery · **expert evidence** and **witness-statement deadlines** (the trifecta George missed in case 10) · **res judicata** — you usually *can't* re-litigate a lost case, only appeal on limited grounds within tight windows · proportionality of cost vs claim · pre-action protocols.

**The 20 questions**
*Open & classify*
1. "Tell me the dispute — who's it with and what's it about?"
2. "Is this something you're bringing, or are you defending a claim against you?"
3. "Roughly how much money is at stake?" *(track)*
4. "When did the events behind this happen?" *(⏰ limitation)*

*Hinge facts*
5. "Who's the other party — an individual, a business?" *(⚖)*
6. "Has anything formal started — a letter before action, a court claim, a hearing?"
7. "What outcome are you actually after — money, an order to do/stop something?"
8. "How strong's your evidence — documents, witnesses, photos?"
9. "Has there already been a court decision on this?" *(res judicata gate)*

*Landmine probes*
10. "Counting back — how many years ago did the underlying problem happen?" *(⏰ 6-yr limitation)*
11. *(if prior judgment)* "Did you lose a case on this before? If so, the route is usually a narrow appeal, not a fresh claim — what did the judge actually say?" *(res judicata + appeal window)*
12. "Were there deadlines you missed — a witness statement, an expert report, directions?" *(procedural fatal flaws)*
13. "Have you got, or can you get, expert evidence if the case needs it?" 
14. "Given the sum involved — are you comfortable the likely cost and stress are proportionate?" *(honest merits)*

*Evidence in context*
15. "Any court papers — claim form, directions order, judgment — are first; can you send them?"
16. "The contract, correspondence, photos, and any quotes or invoices proving your loss."
17. "A schedule of exactly what you're claiming and why — we can help build it." *(the missing schedule of loss)*

*Objective & close*
18. "What's the realistic win you'd settle for?"
19. "Any deadline looming — an appeal window, a hearing, a limitation date?" *(⏰)*
20. "Let me play back the dispute, the amount, the history and the deadlines…" *(reflect-back)*

**Node tree**
```
Iris ──route: litigation──▶ Cole
  N0 open: dispute, claimant/defendant, amount(track), when (Q1–4) ── ⏰ limitation
  N1 hinge: parties(⚖), stage, remedy sought, evidence, prior judgment? (Q5–9)
  N2 landmines: ⏰ 6-yr limit · res judicata + appeal window · missed deadlines · expert evidence · proportionality (Q10–14)
       └─ already lost & no appeal grounds → 🙋 honest "limited options" to object
  N3 evidence: court papers · contract/correspondence/photos · schedule of loss (Q15–17)
  N4 objective + ⏰ (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer
```

---

### 11. Commercial / Corporate (SME) — Agent: **Wren**
*Commercial, brisk, allergic to wasted time. Talks money and risk.*

**Listening for:** business structure · the commercial issue · parties & sums · contracts in place · urgency to trade/operate.
**Live landmines:** **company vs director personal liability** (who's actually contracting) · **shareholder/partnership** disputes hinge on the agreement (or its absence) · **unsigned / "agreed by email"** contracts (case 08 energy) · **IP ownership** defaults (contractor vs employee) · **personal guarantees** · debt-recovery limitation & insolvency signals · GDPR/regulatory exposure.

**The 20 questions**
*Open & classify*
1. "What's the business, and what's the issue you're trying to solve?"
2. "How's it set up — limited company, partnership, sole trader?" *(liability)*
3. "Is this a dispute, a deal, or getting something in place to protect you?"
4. "Who's on the other side — a customer, supplier, co-owner, employee?" *(⚖)*

*Hinge facts*
5. "What's the value or exposure involved?"
6. "Is there a written contract, or was this agreed informally — emails, calls, a handshake?" *(unsigned-deal trap)*
7. "What's the current state — mid-deal, mid-dispute, money owed?"
8. "If it's about owners — is there a shareholders' or partnership agreement?"
9. "Is anything time-critical to keep the business running?"

*Landmine probes*
10. "When you contracted — was it the company on the hook, or did anyone sign personally or give a guarantee?" *(personal liability)*
11. "If it was agreed informally — what exactly was confirmed in writing, even in texts or emails?" *(forming the contract)*
12. "If it involves work product or a brand — who actually owns the IP, and was that ever assigned in writing?"
13. "If money's owed — any sign the other side can't pay, or is winding down?" *(insolvency)*
14. "Any data, privacy, or regulatory angle that could bite?" *(GDPR/compliance)*

*Evidence in context*
15. "Any contract, terms, or the email thread where terms were agreed — that's the spine; can you forward it?"
16. "Company/partnership documents and any shareholder agreement."
17. "Invoices, payment records, and correspondence showing the dispute."

*Objective & close*
18. "Commercially, what's the win — getting paid, exiting cleanly, protecting the business?"
19. "Any deadline — a payment date, a contract expiry, a co-owner forcing a decision?" *(⏰)*
20. "Let me confirm the structure, the parties, the sums and what's in writing…" *(reflect-back)*

**Node tree**
```
Iris ──route: commercial/corporate──▶ Wren
  N0 open: business, structure(liability), dispute/deal/protect, counterparty(⚖) (Q1–4)
  N1 hinge: value, written vs informal, stage, owner agreement, urgency (Q5–9)
  N2 landmines: personal guarantee/liability · informal-contract formation · IP ownership · insolvency signs · GDPR/regulatory (Q10–14)
  N3 evidence: contract/terms/email thread · company+shareholder docs · invoices/correspondence (Q15–17)
  N4 objective + ⏰ (Q18–19)
  N5 reflect-back (Q20)
  N6 → Brief Renderer
```

---

## Part 3 — The orchestrator ("Iris") in detail

Iris is the only agent that hears the raw first utterance. Her whole job is **classify → confirm → set expectations → route** — and she never starts collecting case facts (that's the specialist's job).

```
                ┌────────────────────────────────────────────────┐
   utterance ──▶│  CLASSIFY  (intent + case type + confidence)    │
                └───────────────┬────────────────────────────────┘
                                │
              confidence ≥ θ ?  │  no ─────────────▶ ASK 1 disambiguating Q ──┐
                                │ yes                                          │
                                ▼                                              │
                ┌────────────────────────────────┐                            │
                │  CONFIRM TYPE back to client    │◀───────────────────────────┘
                │  "Sounds like this is about …"  │
                └───────────────┬────────────────┘
                   correct?     │   no ──▶ reclassify (loop, max 2)
                                │ yes
                                ▼
                ┌────────────────────────────────┐
                │  SET EXPECTATIONS               │  what intake covers, that it's not
                │  + ⚖ capture both party names   │  advice yet, ~how long, docs may be asked
                └───────────────┬────────────────┘
                                ▼
                ┌────────────────────────────────┐
                │  ROUTE to character agent       │  hand over case object + classification notes
                └───────────────┬────────────────┘
                                │
        ┌───────────────────────┼───────────────────────────────┐
        ▼                       ▼                                 ▼
   single clear type     multi-issue matter                 out of scope / reserved /
   → one agent           → primary agent + flag             safeguarding
                           secondary for handoff             → 🙋 human / 🛡 support
```

**Classifier signal map (first-utterance → type).** Train/prompt on phrases, not keywords alone:
- "deposit… never protected / scheme" → **Landlord & Tenant** (Sasha)
- "sold as seen / faulty / refund" → **Consumer** (Dev)
- "sacked / dismissed / redundant / discriminated" → **Employment** (Theo)
- "divorce / separated / kids / custody" → **Family** (Noor); but "we lived together, not married" → re-route to **Litigation/TOLATA**
- "buying / selling / completion / mortgage" → **Residential** (Pia); "shop/office/business lease" → **Commercial Property** (Gideon)
- "passed away / probate / executor / will" → **Probate** (Edmund); "make a will / trust / power of attorney" → **Wills** (Margaret)
- "visa / refused / overstay / settle" → **Immigration** (Amara)
- "neighbour / owed me / took to court / dispute" → **Litigation** (Cole)
- "my company / contract / supplier / shareholder" → **Commercial/Corporate** (Wren)

**Routing rules**
- **Confidence gate (θ):** below threshold, ask exactly *one* disambiguating question, then re-classify — never guess silently.
- **Always confirm the type back** before routing; a mis-route cascades into wrong questions.
- **Multi-issue** (e.g. employment + discrimination, or probate + dispute): pick the primary, route there, and tag the secondary so the brief flags a second workstream.
- **Never restart on re-route.** The case object travels; the next agent picks up mid-stream.
- **Reserved / high-stakes / safeguarding → human immediately.** Iris is intake, not advice.

---

## Part 4 — What the brief renderer emits (the payoff)

Every tree terminates in the same one-page triage sheet — the smallest thing a lawyer is glad to receive:

1. **⏰ Urgency banner** — the live deadline first (ACAS clock, 30-day reject, appeal window, the 31-May Info-Sheet, limitation date). If time-critical and it's *not* at the top, the brief has failed.
2. **Classification + statutory basis** — one line (e.g. "Deposit protection failure — Housing Act 2004 ss.213–214; up to 3× penalty").
3. **Hinge-fact chronology** — dated spine, not prose.
4. **Provisional merit signal** — the legal test + whether facts appear to meet it, *explicitly a triage read, not advice*.
5. **⚠ Complications / landmines** — the discretionary-commission clause, the signed completion form, the prior judgment. This section is why the brief beats a transcript.
6. **Evidence inventory** — have / missing / requested.
7. **Objective + amount in dispute.**
8. **Verified vs inferred** — reflected-back facts marked solid; agent guesses flagged. A lawyer trusts a brief that admits its own uncertainty.

---

### Build notes
- **One schema per department** = hinge slots + landmine checklist + required docs. That's the entire "adaptive form."
- **The 20 questions are a pool, not a script** — the planner picks the most valuable next one given what's still empty in the case object.
- **Evidence is in-context prompting**, never a closing checklist; never block the call on a missing doc — log it and move on.
- **Names are placeholders.** Iris / Noor / Theo / Pia / Gideon / Sasha / Dev / Margaret / Edmund / Amara / Cole / Wren — rename to suit your cast.
- **Verify volatile law at runtime.** Section 21 (gone 1 May 2026), the 31-May Info-Sheet penalty, ACAS limits, and limitation periods all change; the time-limit guard node should check current law, not trust this doc.
