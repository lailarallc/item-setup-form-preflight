# Item Setup Form Pre-flight — Current Work Plan

The current arc of work. Updated when the arc changes, not every
session. For session-by-session state, see HANDOFF.md.

---

## 2027 refresh pass (2026-12-23, branch refresh-2027)

Owner-directed, from the "Lailara 2027 plan, version 3" doc. One pass, one pull request.

- [x] Sample on arrival: the readiness page runs the sample product list against Walmart and opens on the report; buttons re-run it for Costco, UNFI and KeHE; "Check Your Own File" goes to the upload screen. The upload screen is usable while the sample loads, and a failed load leaves the visitor there with no error
- [x] The page says the visitor's file is read in the browser tab and stays on their computer (checked in the code: the only `fetch` in the app is for the sample file)
- [x] 2027 colors in `src/css/main.css` (logo green buttons and menu highlight, deep navy headings, berry warnings in place of orange, dark forest footer and dark card); Source Serif 4 headings; Playfair fonts removed; shared tab icon
- [x] Header with the Lailara LLC wordmark and the tool name on all three pages; three-lane footer; content width 1200px
- [x] "Counted" headline, first-person line, invented-company sentence; headings in title case on the readiness page
- [x] Closing "How to Check These Figures" section
- [x] The "free read" and "No call" offers and the /services link are replaced by "Describe it in writing. I reply within one business day."
- [ ] Schema Diff and Case Study pages got the header, footer, colors and font only. Their copy and headings are unchanged; the case study waits for the Cinderhaven rerun
- [ ] New screenshot, video and share image: redone once and last (website repo)

Checked in a local test copy at 1440 and 375 (no sideways scroll; sample report loads; partner switch and own-file path work). The test copy took the Excel reader and the Python runtime from the npm registry, because their download hosts are blocked in the build session; the committed code still loads both from their usual hosts.

---

## Goal

Build a client-side readiness tool where a user drops a product master
(Excel or CSV), picks a retailer/distributor, and gets a plain-English
verdict on exactly which fields will bounce and why — powered by codified
partner schemas and a four-tier validation engine, all running in-browser
via Pyodide. All six deliverables (schema library, validation engine,
readiness tool, paired schema-diff view, audit CLI, case study) ship
together, with the readiness tool as the centerpiece.

## Why this arc, why now

The published portfolio proves data analysis and document extraction but
does not yet show the discipline that prevents the most expensive failure
in specialty food: a blown product launch. Item setup is where clean
product data either pays off or fails publicly, in front of the retailer,
on a deadline. Built in parallel with other active projects; no deadline.

## Business question this arc answers

Is this product actually ready to submit to this specific retailer,
and if not, exactly which fields will bounce and why?

## Key constraints (from /clarify — 2026-06-04)

- **UX bar:** Assume the user is an idiot. Fuzzy column matching,
  guided experience, plain-English error messages. Structured error
  contract is internal only.
- **Input formats:** Excel (.xlsx) and CSV — two options, explicitly
  stated in the UI.
- **Analytical integrity:** Four partner schemas codified honestly.
  Whatever pattern emerges is the story. No manufactured narrative.
- **Dependency risk:** Dimension & Weight Integrity fields must be
  checked before consuming physical attributes. Pydantic v2 + Pyodide
  compatibility needs early technical verification.

## Tasks

Work in vertical slices — one section/feature end-to-end before moving
to the next.

- [x] Requirements doc written (docs/brainstorms/2026-06-04-item-setup-preflight-requirements.md)
- [x] Implementation plan written (docs/plans/2026-06-04-001-feat-item-setup-preflight-plan.md)
- [x] Headless doc review — 5 safe_auto fixes applied, 14 actionable findings noted for implementation
- [x] D&W Integrity dependency verified — field names match exactly
- [x] U1: Project foundation — Vite + Tailwind v4 + Alpine.js + Pyodide Worker scaffold
- [x] U2: Validation engine core + Walmart schema
- [x] U3: File input + fuzzy column matching
- [x] U4: Readiness tool UI + Pyodide integration
- [x] U5: Remaining partner schemas — Costco, UNFI, KeHE
- [x] U6: Paired schema-diff view
- [x] U7: Audit CLI
- [x] U8: Case study page + Cinderhaven data + final polish

## Out of scope for this arc

- Becoming a PIM — this is a pre-flight check, not a system of record
- Auto-submitting to retailer portals
- Re-deciding physical field values (Dimension & Weight Integrity owns that)
- General product-data completeness scoring (PDH owns that)
- Parsing each partner's completed proprietary workbook (cell-coordinate
  tar pit; PDF->structured is carried by the remittance parser)

## Definition of done for this arc

- [x] Partner schema library codified in YAML for all four (Walmart, Costco, UNFI, KeHE)
- [x] Four-tier validation engine (presence -> format -> conditional -> GTIN hierarchy) with typed error contract
- [x] Readiness tool runs in-browser via Pyodide — drop Excel/CSV, pick partner, get plain-English verdict
- [x] Fuzzy column matching handles common field name variants
- [x] Paired schema-diff view (retailer vs retailer, distributor vs distributor) with whatever pattern honestly emerges
- [x] Audit CLI parses standardized master export for local pre-flighting
- [x] Case study write-up with Cinderhaven launch scenario
- [x] All visual output follows Lailara design system
- [x] Portfolio-ready — linkable from site, shareable on LinkedIn

---

## Arc history

### 2026-06-04 — Foundation
- Outcome: Project scaffolded, brainstorm brief in place, tech stack decided
- Tag: v0.1-foundation

### 2026-06-04 — Planning complete
- Outcome: Full requirements doc (23 reqs), 8-unit implementation plan, headless doc review with 5 fixes applied, D&W dependency verified
- Tag: v0.2-planning

### 2026-06-05 — Arc complete
- Outcome: All 8 units built, reviewed, QA'd, deployed. Live at preflight.lailarallc.com. CI/CD on push to main. Every definition-of-done item checked.
- Tag: (pending user confirmation)

---

## Improvement arc — 2026-12-16 (/improve batch, unattended)

**Goal:** Improvement pass: make the audit CLI runnable as documented, retire Pydantic remnants, and put the tests/ suite under CI.

**Why this arc, why now:** Scheduled /improve batch on 2026-12-16 (last review: 2026-09-23 audit-only, next due 2026-12-22). No owner interview (batch rule); the 2026-09-23 audit findings stand in for owner concerns. Audit found: the CLI module was a silent no-op under `python -m`, README/CLAUDE.md/pyproject still named Pydantic, and the 114-test tests/ suite ran in no CI workflow. Gitleaks: clean (88 commits, tree).

**Tasks:**
- [x] `__main__` guard in src/cli/audit.py + module-entrypoint tests
- [x] Drop unused pydantic dependency; fix README, CLAUDE.md, golden.yml and two code comments
- [x] README shows the CLI command, flags and exit codes
- [x] New tests.yml runs `python -m pytest tests -q`
- [x] Code review (ce-code-review, report-only); fix confirmed findings

**Out of scope (deferred, with reason):**
- SheetJS `xlsx` 0.18.5 advisories (CVE-2023-30533, CVE-2024-22363): the fix is a dependency source change to the SheetJS CDN build; batch rule bars new installs. Logged under Needs you.
- `item-preflight` console script: the wheel ships `cli/` and `engine/` as top-level packages, so `src.cli.audit:cli` cannot resolve. Fixing it means a package-layout change; README documents the module form instead.
- nginx security headers (CSP, nosniff): a CSP must allow the Pyodide CDN and WebAssembly and needs a live browser check; `add_header` in each location block also overrides server-level headers. Not verifiable in this pass.
- 67 Ruff errors (Sept count): ruff is not installed on this machine; not re-counted.
- `superfly/flyctl-actions/setup-flyctl@master` unpinned and client-mode.yml stale: deploy workflow / fleet-copied file. Logged under Needs you.
- docs/solutions/…pyodide-web-worker… still recommends pinning pydantic: protected pipeline doc; refresh with /ce-compound-refresh.

**Definition of done:**
- [x] `python -m src.cli.audit --help` lists the `audit` command; a module run on a failing master exits 2 (tests/test_cli.py::TestModuleEntrypoint)
- [x] `grep pydantic pyproject.toml` returns nothing; full suite passes
- [x] tests.yml parses and its command passes locally (115 passed)

---

## Improvement history

<!-- Entries are added by /improve — don't delete this section -->

### 2026-09-23 — Audit (health check only)
- **Findings:** 0 critical, 4 important, 4 nice-to-have
- **Top concerns:** The Excel upload path parses user files with SheetJS `xlsx` 0.18.5 (npm), which has known prototype-pollution (CVE-2023-30533) and ReDoS (CVE-2024-22363) advisories; the fixed builds ship only from the SheetJS CDN, not npm. The advertised audit CLI has no working entrypoint: `python -m src.cli.audit` exits silently (no `__main__` guard), the `item-preflight` console script is not installed (no build-system config, top-level package named `src`), and the README never shows a CLI command. HANDOFF.md stops at 2026-06-23 while 32 commits landed on origin/main since (client-mode conversion, golden/drift CI gates, OG meta, gitleaks hook), and README/CLAUDE.md still say "Pydantic v2" although the engine moved to stdlib dataclasses on 2026-06-20 and `pydantic` is still a declared runtime dependency. Nice-to-have: 67 Ruff errors (58 line-length, 4 E402, 4 import-sort, 1 unused import); client-mode.yml comments say v0.2.1 but pin v0.2.2; `superfly/flyctl-actions/setup-flyctl@master` is unpinned; nginx.conf sets no security headers (CSP, X-Content-Type-Options). Healthy: 127/127 pytest pass, canonical drift gate clean, all four CI workflows green on the last origin/main push, .gitignore covers secrets and engagement data, no DOM-injection sinks in the frontend. Manual security/code-quality/data pass replaced the automated reviews.
- **Action taken:** Audit only — no fixes this session
- **Next review:** 2026-12-22

### 2026-12-16 — Improvement pass
- **Trigger:** scheduled review (/improve batch 2026-12-16, unattended)
- **What was reviewed:** code, tests, CI workflows, dependencies, docs, workflow files, git history secrets (gitleaks), ce-code-review (6 reviewers, report-only)
- **What was fixed:** CLI `__main__` guard + 2 module-entrypoint tests; pydantic dependency and stale Pydantic mentions removed; README CLI usage with flags and exit codes; tests.yml CI job for the tests/ suite. Tests 127 -> 129 passed (full run).
- **Deferred:** xlsx advisories (dependency change, Needs you); console-script layout; nginx headers; Ruff; flyctl pin and client-mode.yml re-copy (Needs you); stale docs/solutions note. See the 2026-12-16 arc above.
- **Next review:** 2027-03-16 (stable: feature work done since June; December commits were fleet copy sweeps)
