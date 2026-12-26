# Hushgrid UI

**Night Couriers — an independent printed-manga UI anthology by Brajesh Kumar.** Eight existing functional controls turn fictional local data tasks into tactile editorial scenes: ink relay gates, cartridge racks, manuscript redaction, film reels, proof seals, role keycards, dispatch envelopes and contract stamps. Each illustration reacts to actual state; it is not a substitute for semantics or computation.

[Interactive gallery](https://brajesh31-dev.github.io/hushgrid-ui/) · [Design principles](DESIGN.md) · [Developer documentation](docs/README.md)

![Original Night Couriers anthology cover](art/night-couriers-cover.webp)

## Table of contents

- [Current scope](#current-scope)
- [Eight controls](#eight-controls)
- [Design and interaction](#design-and-interaction)
- [Get started](#get-started)
- [Local packages](#local-packages)
- [Integration and event contracts](#integration-and-event-contracts)
- [Verification and accessibility](#verification-and-accessibility)
- [Privacy and security](#privacy-and-security)
- [Maintenance and rights](#maintenance-and-rights)

## Current scope

| Source measure | Audited baseline |
| --- | ---: |
| Complete standalone controls | 8 |
| Root umbrella source manifest | 1 |
| Existing local WebP illustrations | 11 |
| New components or repositories in this enhancement | 0 |
| Public npm availability asserted | 0 |

The baseline for current maintenance is source commit f7112f8 (69 tracked files). Existing names, runtime, art and interactions are retained. Current source inventory is not a new Pages deployment or verified release claim. A local source archive contains artwork; proposed code-only release preparation covers seven independently reviewed original-source controls, excluding artwork and media; Packet Route remains source-only because its runtime directly references the three dedicated character art files. Separate artifact and hosted verification are required. npm submission is deferred.

## Eight controls

| Component | Manga chapter and actual behavior | Standalone | Usage |
| --- | --- | --- | --- |
| Packet Route | Courier Cut — weighted local graph, detour, no route and reverse | [Demo](packet-route/index.html) | [Guide](packet-route/README.md) |
| Memory Vault | Cartridge Press — three service allocations in shared 20-unit rack | [Demo](memory-vault/index.html) | [Guide](memory-vault/README.md) |
| Data Mask | Ink Veil — selected pattern redaction regions and exact UTF-8 export | [Demo](data-mask/index.html) | [Guide](data-mask/README.md) |
| Replay Buffer | Rewind Folio — reconstruct recorded sample events at actual timeline positions | [Demo](replay-buffer/index.html) | [Guide](replay-buffer/README.md) |
| Checksum Lens | Seal Proof — compute real local SHA-256 of text or a file and compare | [Demo](checksum-lens/index.html) | [Guide](checksum-lens/README.md) |
| Permission Lattice | Keycard Gate — inherited sample role grants with explicit allow/deny overrides | [Demo](permission-lattice/index.html) | [Guide](permission-lattice/README.md) |
| Dispatch Queue | Dispatch Chute — reorder fictional jobs and local timed worker, pause/cancel/requeue | [Demo](dispatch-queue/index.html) | [Guide](dispatch-queue/README.md) |
| Schema Forge | Contract Stamp — fixed four-rule JSON editor with actual validation and export | [Demo](schema-forge/index.html) | [Guide](schema-forge/README.md) |

## Design and interaction

![Courier at a clear route](packet-route/assets/courier-run.webp)

Courier Cut establishes the visual language: warm cream paper, strong black gutters, indigo and ochre spot ink, original manga character frames and expressive captions. The relay gate's state changes a computed minimum-cost path; the courier appears in clear, detour or blocked artwork only when real local routing changes. A cartridge is allocated because the service budget changed, not because an arbitrary animation completed. Other controls use the same principle through ink strips, recorded film time, matching stamps, effective policy decisions, actual queue progress, and validation proofs.

![Courier detour](packet-route/assets/courier-detour.webp)

The fictional graph is not a live network; capacity is a sample budget, not device memory. Redaction preview is limited and retains editable original text, not guaranteed anonymization. Checksum equality is not authenticity. Policy visualization is not authorization. Jobs and replay describe local sample data, not remote workers. Schema Forge implements one specific sample contract, not a general schema engine.

Read [DESIGN](DESIGN.md), [motion](docs/motion.md) and [accessibility](docs/accessibility.md) for state-led interaction and review boundaries.

## Get started

Use an authorized local checkout. Node and npm are used for archive checks; the browser runtime has no external package dependencies.

```bash
git clone https://github.com/brajesh31-dev/hushgrid-ui.git
cd hushgrid-ui
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ to load the gallery, or http://127.0.0.1:8000/packet-route/index.html to inspect a standalone scene. Every component has its own HTML, CSS, JavaScript and local illustration files. Checksum Lens requires HTTPS or localhost for Web Crypto. Stop the local server after reviewing.

```text
hushgrid-ui/
  index.html, gallery.css, gallery.js
  art/                      original cover
  packet-route/
    index.html
    packet-route.js
    packet-route.css
    assets/                 original action panels
    README.md, LICENSE, package.json
  <seven companion folders> independent local demos
  tools/                    browser and archive verification
  docs/                     developer and maintenance guidance
```

## Local packages

Existing manifests include their component artwork. The command below creates a local source-review archive only; no upload or public registry install is implied.

| Component | Local pack command (checkout root) |
| --- | --- |
| Packet Route | `npm pack ./packet-route --offline --ignore-scripts` |
| Memory Vault | `npm pack ./memory-vault --offline --ignore-scripts` |
| Data Mask | `npm pack ./data-mask --offline --ignore-scripts` |
| Replay Buffer | `npm pack ./replay-buffer --offline --ignore-scripts` |
| Checksum Lens | `npm pack ./checksum-lens --offline --ignore-scripts` |
| Permission Lattice | `npm pack ./permission-lattice --offline --ignore-scripts` |
| Dispatch Queue | `npm pack ./dispatch-queue --offline --ignore-scripts` |
| Schema Forge | `npm pack ./schema-forge --offline --ignore-scripts` |
| Umbrella source | `npm pack . --offline --ignore-scripts` |

Inspect archive entries and install into an authorized disposable consumer using `npm install --offline --ignore-scripts /absolute/path/to/archive.tgz`. The gallery's planned @brajesh31-dev package coordinates are not public npm availability claims. Do not redistribute artwork-bearing source archives as original-code-only release. See [integration](docs/integration.md) and [release planning](docs/release-planning.md).

## Integration and event contracts

The current components enhance their own standalone DOM, not a uniform custom-element API. The exact scripts depend on their documented markup and IDs; use a standalone iframe or isolated same-origin page when embedding multiple instances. A root element emits bubbling events on real model/render changes; consumers can observe their exact detail, but must not treat these values as trusted remote authorization or network state.

| Control | Event |
| --- | --- |
| Packet Route | hushgrid-route-change |
| Memory Vault | hushgrid-allocation-change |
| Data Mask | hushgrid-mask-change |
| Replay Buffer | hushgrid-replay-change |
| Checksum Lens | hushgrid-checksum-change |
| Permission Lattice | hushgrid-policy-change |
| Dispatch Queue | hushgrid-queue-change |
| Schema Forge | hushgrid-validation-change |

See [API integration guide](docs/integration.md) for exact detail fields from source, local-state caveats and event observation. Preserve labels, native controls, literal text and feedback when adapting markup.

## Verification and accessibility

The existing [browser verification](tools/verify.cjs) asserts actual state for all eight controls at 930, 390 and 320 CSS pixels. The root [archive verifier](tools/verify-pack.sh) packs and installs nine existing source archives offline, including their artwork, and checks required files. The existing [Pages workflow](.github/workflows/gallery.yml) installs pinned Playwright and Chromium, verifies browser and archive behavior, stages the gallery and deploys main after successful gates. These are existing test entry points and intended assertions, not new hosted run results. The maintained browser suite replaces the optional audio context with a silent test double and checks cue lifecycle counters alongside route state; no real sound is generated or played. Hosted exact-run verification remains pending.

Read [testing](docs/testing.md), [accessibility](docs/accessibility.md), and [motion](docs/motion.md) for actual regression expectations, focus, input, responsive design and evidence. Reduced motion is not the same as disabling real interaction. Automated checks do not imply comprehensive assistive technology conformance.

## Privacy and security

All demos use fictional state and local computations. Redaction may miss sensitive text; digest matches do not prove safety; policy preview is not real access enforcement; dispatch tasks do not run remotely. No secrets, private files or real network targets should be entered in sample previews. Explicit local file selection/download/clipboard operations must report actual results. Consult [privacy](docs/privacy.md) and [SECURITY](SECURITY.md). Existing audio-related source stays unchanged and no sound is added or played in the maintenance task.

## Maintenance and rights

The [license](LICENSE) covers the existing original code; illustrations are original generated art for this anthology and not affiliated with any anime franchise. Do not infer blanket distribution rights to generated art or third-party materials. Keep art/media out of the proposed original-code-only distribution and retain applicable notices. No public npm staging or submission is asserted.

- [CONTRIBUTING](CONTRIBUTING.md) — scoped changes, tests, one meaningful file per commit.
- [SUPPORT](SUPPORT.md) — reproducible reports and live/source distinction.
- [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md) — respectful review.
- [CHANGELOG](CHANGELOG.md) — actual scope and historical evidence.
- [Governance](docs/governance.md) — approval, review and release gates.

## Reviewed registry preview boundary

The seven original-code-only control archives plus umbrella preserve JavaScript, CSS and source-specific event detail types; Packet Route remains source-gallery-only with its artwork-dependent scenes. Eight public GitHub Packages and named releases are verified, with 24 exact attachment checksums, 21 exact jsDelivr source matches and 95 browser event snapshots. All hosted gallery, archive, documentation/type and security gates passed. [Releases](https://github.com/brajesh31-dev/hushgrid-ui/releases) · [Publication workflow](https://github.com/brajesh31-dev/hushgrid-ui/actions/runs/51966230350) · [Durable npm-ready inventory](docs/STAGING-INVENTORY.md). The 16 public npm-scope archives are ready, not submitted. Public npm actual submission remains deferred. See [distribution and install coordinates](docs/DISTRIBUTION.md).
