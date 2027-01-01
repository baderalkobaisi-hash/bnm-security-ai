# BNM Security AI 🛡️
> Multi-Agent Defense & Readiness Mesh — OAW MVP 0.2 reference-runtime prototype; conformance not independently established

Built by **BNM Digital** (Bader Mohamed Qatami Mohamed Alkebaisi) for the **Cognizant Open Agentic Web Challenge**.

## Key Features
- **Instant Bilingual UI (English LTR / Arabic RTL)**
- **5 training roles:** Sentinel-Risk, Bastion-Readiness, Vanguard-Crisis, Drill-Instructor, Brief-Master
- **Interactive Executive Command Dashboard**
- **Risk Assessment Engine** (deterministic fictional-data demo; no Gemini API call)
- **Facility Readiness Grading (A–F)** with Radar Chart & Gap Analysis
- **Branching Crisis Simulator (TTX)** with decision latency tracking
- **Automated Bilingual Executive Reports** (Print / PDF / Markdown)
- **OAW manifest, network and reference-runtime prototype at `agents.html`**

## Quick Start
1. Install locked dependencies: `npm ci`
2. Run your Vite/React dev server: `npm run dev`
3. Toggle between **English** and **العربية** directly from the top bar.
4. Build the static demo with `npm run build`.
5. Open `agents.html` to load the pinned OAW reference runtime. Real inference requires an explicitly configured compatible router/model and authorized credential; no paid API calls have been performed.

## License
BNM Digital project license to be confirmed by the owner before final submission. Vendored official runtime retains Apache-2.0 license in `public/runtime/LICENSE.txt`.

## Scope and provenance
This is an educational simulation only. All locations, readiness scores, events, and results are fictional; none represent actual infrastructure. No connection to operational systems, no live security assessment or emergency service. The first Canvas source was preserved privately; facility names and unsupported claims were removed in the public-ready working copy. Official OAW challenge-start specification pinned at commit `e4a8727d5c6807233b8976f28494bbdac7bc1c6e` (MVP 0.2), with the bundled reference runtime copied unchanged from the organizer's Apache-2.0 example. No claim of full conformance without tests and authorized real inference.
## Demonstration case
The OAW console presents the synthetic incident DEMO-001 and a read-only `website_get_demo_incident` action that retrieves the same record, source, status and human-review recommendation displayed on the page. The action does not access any security system or trigger an operation. For a real-model test, use the example query shown by the runtime after configuring an authorized router. No paid model test has been performed.

## Current verification
- `npm test`: 4/4 passed in the V5 candidate QA (bilingual UI, distinct visual modules, network schema and fictional action parity).
- `npm run build`: successful with nonfatal bundle and module directive warnings.
- Local HTTP file probe: 9/9 paths returned HTTP 200; explicit permissive CORS header in the test server only, not evidence of HTTPS hosting.
- Organizer conformance checker `9211d76cf2d532b027127bc1aca3ef78b112964b` run 2027-01-01 on the public HTTPS V5 site: PASS for published files and scripted browser page checks. Four scripted model requests and a successful read-only `website_get_demo_incident` call; P2 real model request skipped because no key was set. This is not a real-model or final judging PASS.

## Visual revision v5
The dashboard has been fully restyled with a light executive design, a top-card module navigator, eight distinct full-page background palettes, eight custom vector symbols across navigation and hero illustrations, a breathing shield-and-signal BNM logo with reduced-motion support, and unique module icon badges, RTL/LTR presentation and accessible active navigation. The UI changes do not alter training logic, the public manifests, actions, or the organizer runtime. V5 is deployed at https://baderalkobaisi-hash.github.io/bnm-security-ai/ (release commit `3d79010bff56fa26a60b26bd63b799d8b81c09f3`). Six release files matched the reviewed candidate byte for byte; all eight modules and the Arabic/English switch were exercised on the public page. No live model test has been performed.
