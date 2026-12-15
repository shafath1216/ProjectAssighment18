# Toolshop — QA Strategy

This is a proposed strategy. It does not claim that any test has been written or run. Numerical NFR targets below remain proposed pending instructor approval, as stated in `01-srs.md` section 5.

## 1. Risk table

Impact and likelihood are initial qualitative estimates, not measured values [verify]. Use this rubric consistently: impact H means account integrity or a release-critical flow may be affected; M means a major workflow or planned coverage may be blocked; L means impact is contained with a workaround. Likelihood H means the behavior has been observed or a documented conflict is present; M means plausible but unconfirmed or environment-dependent; L means no trigger is currently identified. Priority is QA planning order, not a re-statement of SRS priority: P1 risks gate the affected test or release, P2 risks must be treated before the affected coverage is accepted, and P3 risks are monitored.

| ID | Description | Impact | Likelihood | Priority | SRS IDs | Mitigation / response |
|---|---|---|---|---|---|---|
| R-01 | Tests could change shared demo customer data, affecting other users or leaving shared state behind. | H | M | P1 | FR-ACC-03, FR-ACC-04, FR-ACC-06, FR-ACC-09, FR-CAT-39, FR-CHK-28–FR-CHK-30 | Use only a team-created account and owned test data; avoid shared demo accounts; clean up only through documented operations. |
| R-02 | Password recovery sets the account password to the fixed value `welcome02`; use outside a dedicated test account could expose or disrupt an account. | H | M | P1 | FR-AUTH-12 | Restrict recovery checks to the team's dedicated account and confirm the test setup before executing them. |
| R-03 | The UI's 6-character minimum and API's 8-character minimum are unresolved, so one layer may reject data accepted by the other. | H | H | P1 | FR-AUTH-26, FR-AUTH-28 | Keep UI and API expectations separate; do not mark the shared rule compliant until the conflict is resolved [verify]. |
| R-04 | `POST /messages` documents field limits, but the rejection status and response for over-limit Subject, Message, and Email values are not documented or tested. | M | H | P1 | FR-CON-10, FR-CON-11, FR-CON-13 | Mark rejection assertions [verify]; confirm the contract before asserting a rejection status or body. |
| R-05 | Payment checking and guest-order submission have not been run, leaving payment and invoice behavior unverified; order testing also requires instructor approval. | H | H | P1 | FR-CHK-28, FR-CHK-29, FR-CHK-30 | Do not submit payment or an order before instructor approval; then use dedicated account and test values and record the result. |
| R-06 | A checkout `TypeError` was observed when cart state was null, but the expected direct-navigation behavior is undefined; this remains a candidate, not a confirmed defect [verify]. | H | M | P2 | FR-CHK-23 | Confirm the expected empty-cart behavior before classifying it; preserve the console evidence and avoid treating the candidate as a confirmed failure. |
| R-07 | FR-CAT-25 is P1, while the architecture marks admin operations out of scope; the setting's effect on storefront CO2 features is unconfirmed [verify]. | M | H | P1 | FR-CAT-25 | Resolve scope with the instructor before designing an admin-dependent test or reporting the requirement as covered. |
| R-08 | Timing variation or the postcode lookup dependency may make address-lookup tests nondeterministic; the deployed lookup provider is unconfirmed [verify]. | M | H | P2 | FR-CHK-12 | Keep lookup assertions focused on documented query fields; confirm the provider and use an approved deterministic test setup if available. |

## 2. Test mix

These are target shares of planned QA effort and planned test cases, not counts of tests already written.

### Effort allocation

| Layer | Target share | Rationale |
|---|---:|---|
| UI | 55% | Prioritize visible behavior and cross-layer differences, including the unresolved registration password rule (R-03), checkout behavior (R-05, R-06), and the CO2 setting scope (R-07). |
| API | 35% | Cover documented request/response contracts and isolate boundary behavior for recovery, payment, orders, and contact rejection (R-02, R-04, R-05). Restrict state-changing checks to team-owned data (R-01). |
| Accessibility | 10% | Reserve effort for the proposed core-page automated accessibility and keyboard targets in NFR-06 and NFR-07; prioritize core user flows. |
| **Total** | **100%** | |

### Planned test-case priority mix

| SRS priority | Target share | Rationale |
|---|---:|---|
| P1 | 70% | Concentrate planned cases on must-work behavior and the highest planning risks, especially shared data, account recovery, password conflict, contact limits, and payment/order uncertainty (R-01–R-05, R-07). |
| P2 | 25% | Cover important secondary behavior, including the checkout candidate and postcode lookup dependency (R-06, R-08), plus related boundary cases. |
| P3 | 5% | Reserve a small share for lower-priority exploratory and optional behavior after P1 and P2 risks have planned coverage. |
| **Total** | **100%** | |

The percentage split is a planning target [verify], not a measured effort baseline. Keep the target allocation unless the approved scope changes; report any change in the next strategy revision.

For the planned test-case mix, count one case per distinct SRS assertion and input scenario. Do not count repetitions across browsers or consecutive runs as additional cases; parameterized inputs count separately when they produce distinct expected outcomes.

## 3. Entry and exit criteria

The NFR thresholds below are proposed targets from `01-srs.md` section 5, not measured results. Any additional gate not stated in an NFR is marked [verify].

### Entry criteria

- All **83 of 83 P1 SRS requirements** have a planned test-case reference, expected result, and traceable SRS ID before execution begins.
- The test plan identifies the owner and cleanup method for every state-changing case; **0** cases may write to shared demo accounts. Use only a team-created account and test data.
- The three required browser engines—Chromium, Firefox, and WebKit—are available for the NFR-04 compatibility run.
- Payment checking and order submission remain blocked until instructor approval (FR-CHK-28–FR-CHK-30).
- The unresolved password minimum, contact rejection behavior, admin CO2 scope, and checkout candidate have a recorded disposition or remain explicitly marked [verify].

### Exit criteria

- **100%** of planned P1 cases pass in **3 consecutive complete runs** in Chromium, Firefox, and WebKit, with **0** open P1 defects. This is a proposed release gate beyond the SRS NFR thresholds [verify].
- NFR-01: main-content navigation P95 is at most **3 seconds** over **30 runs per route**.
- NFR-02: API response P95 is at most **2 seconds** over **100 requests per endpoint**; run state-changing operations only in an isolated environment.
- NFR-04: planned smoke coverage completes in all **3 browser engines**.
- NFR-05: **0** horizontal-overflow failures across **18 viewport/browser combinations** (6 viewport widths in 3 engines).
- NFR-06: **0** critical or serious automated accessibility violations on these proposed core pages [verify]: home/catalog, product detail, login and registration, checkout, account, and contact.
- NFR-07: **100%** of the interactive controls on those pages pass the keyboard-access criteria. The proposed inventory [verify] includes navigation, catalog search/filter/sort/pagination, quantity and cart controls, authentication and registration fields, checkout controls, account controls, and contact-form controls.
- NFR-08: form feedback appears within **1 second** of the defined validation trigger.
- NFR-12: both web and API origins negotiate TLS **1.2 or higher**.
- NFR-03, NFR-09, NFR-10, and NFR-11 remain deferred from the exit decision unless the instructor approves and the required monitoring or isolated infrastructure is available [verify]: availability of at least **99.5% per calendar month**; at least **99.5%** successful responses across **1,000** valid isolated API requests; **100 concurrent sessions** with API P95 at most **2 seconds**; and recovery objectives of RTO at most **4 hours** and RPO at most **24 hours**.

## 4. Review findings (STRATEGY-R1)

| Finding | Severity | Decision | Reason |
|---|---|---|---|
| The H/M/L likelihood and impact ratings had no defined scoring rubric (R-01–R-08). | Medium | Changed | Added a qualitative rubric above; the ratings remain estimates [verify] until supported by test evidence. |
| Risk priority P1/P2/P3 could be confused with SRS requirement priority. | Medium | Rejected | The risk-table introduction now defines priority as QA planning order, distinct from SRS requirement priority. |
| R-01 depends on test-account ownership and cleanup, but the target environment's cleanup behavior is not confirmed (FR-ACC-03, FR-ACC-04, FR-ACC-06, FR-ACC-09). | High | Accepted | Keep the zero-shared-account-write gate; cleanup remains limited to documented operations, and unconfirmed cleanup is not assumed. |
| R-02 involves a fixed reset password that must be restricted to the team's account (FR-AUTH-12). | High | Accepted | Retain recovery testing only against the team's dedicated account; do not run it against shared demo accounts. |
| The test-mix percentages do not yet have a measured effort baseline. | Low | Accepted | Retain the stated shares as planning targets, not measured results; revise them only if approved scope changes. |
| The P1/P2/P3 percentages did not define how parameterized or cross-browser cases are counted. | Medium | Changed | Added a counting rule: distinct assertion/input outcomes count as cases; browser and run repetitions do not. |
| The proposed 3-run, 100%-pass P1 gate is additional to the NFR thresholds and may be costly across 3 engines. | Medium | Accepted | Keep it as a deliberately strict proposed gate for P1 reliability; it is not represented as an SRS NFR or as already achieved [verify]. |
| “0 open P1 defects” needed a rule for blocked, deferred, or accepted risks. | High | Changed | No blocked or deferred P1 case counts as passing; the exit gate requires zero open P1 defects and 100% P1 pass rate. |
| NFR-03 and NFR-09–NFR-11 require monitoring or infrastructure unavailable for this assignment. | High | Changed | Keep these NFRs explicitly deferred and non-gating unless the necessary approved infrastructure becomes available; do not report them as measured. |
| NFR-06 and NFR-07 lacked reproducible core-page and interactive-control inventories. | Medium | Changed | Added a proposed page and control inventory above, marked [verify] because the SRS does not enumerate those sets. |
| R-06 is a candidate observation, and FR-CHK-23 is P2; the expected direct-checkout behavior is not defined. | Medium | Accepted | Keep the observation as a candidate; do not count it as a confirmed defect or pass/fail result until the expected empty-cart behavior is documented. |

Finding count: **11**.