# Verification and evidence

This guide describes actual existing tests, review scope and limitations. Baseline f7112f8 has eight controls. Current maintenance keeps existing behavior and artwork. An assertion in source is not a new passed test or Pages result.

## Existing entry points

```sh
node --check gallery.js
node tools/verify.cjs
bash tools/verify-pack.sh
```

The browser suite needs Playwright 1.56.0 and Chromium as installed by the existing [workflow](../.github/workflows/gallery.yml); it uses PLAYWRIGHT_MODULE when supplied. Local HTTP server binds to loopback and serves files. If a browser runtime is absent, report the actual limitation rather than claiming hosted success. The baseline had an optional sound-enabled route action; the maintenance revision uses a silent AudioContext test double with cue lifecycle counters and route state checks, no sound produced or played. Do not execute the prior audio-playing branch unchanged.

The archive verifier packs root and eight components with lifecycle scripts disabled, installs each offline in an isolated temporary directory, and checks actual package manifests and required component HTML/JS/CSS/README/LICENSE/WebP or umbrella standalone HTML. This verifies existing source-review archive inclusion, not a public registry package or separate code-only distribution. See [release planning](release-planning.md).

## Existing browser assertions to preserve

The suite checks widths 930, 390 and 320 CSS px (reduced motion at 320), actual local interaction and page errors/overflow. Examples:

| Source | Existing assertions |
|---|---|
| Packet Route | Aster→Braid→Dusk→Flux 41 ms, real alternate route 43 ms, blocked with empty pulse, restore/reverse/identity route and illustration decode |
| Memory Vault | Initial 8/20, keyboard fill to20, dynamic max and release, restore8 and free cell count |
| Data Mask | Actual selected spans, overlapping regions, literal custom phrase, downloaded UTF-8 bytes equal preview |
| Replay Buffer | Event at 00:10, queued/processed/online result and angle, playback pause, reverse step/reset |
| Checksum Lens | Known text and local file hash of hello, valid/invalid reference behavior |
| Permission Lattice | Role grant union, explicit overrides and clear/reset, actual decision labels/reasons |
| Dispatch Queue | Real local processing, pause and requeue distinct from history, native progress |
| Schema Forge | Actual fixed contract result, invalid cases, formatting and JSON download bytes |
| Gallery | Actual eight source records, search filtering and standalone links |

For further review verify no runtime network request, independent documents, exact browser event details, disabled/invalid/reset and responsive layout, both motion modes and real assistive technology behavior. The script does not certify all privacy, runtime security or authorship. Test evidence must identify exact source SHA, local or hosted environment, actual run results, skipped cases and limitations.

## Pages and distribution

The workflow checks browser and clean local source archives, copies the existing manifest files, and deploys only from main after required verification. Confirm exact Actions run and public source behavior before declaring current revision live. Code-only release eligibility and artifact checks are separate; no gallery assets included, Packet Route held source-only. npm staging/submission deferred. No fictional release evidence. See [governance](governance.md).

## Verified hosted checkpoint

For exact source `ca788e231eb003b45975344fa2ae2f0e5fec817c`, [source gallery and Pages](https://github.com/brajesh31-dev/hushgrid-ui/actions/runs/51965817098), [archive and installed package fixtures](https://github.com/brajesh31-dev/hushgrid-ui/actions/runs/51965817407), [documentation and TypeScript](https://github.com/brajesh31-dev/hushgrid-ui/actions/runs/51965817428) and [CodeQL](https://github.com/brajesh31-dev/hushgrid-ui/actions/runs/51965816572) all succeeded. The source event fixtures cover 35 exact snapshots over eight controls; installed umbrella and individual scopes each cover 30 snapshots over seven code-only controls. Original interaction tests at 930, 390 and 320 pixels remain in place; optional Packet Route cue invocation is verified using a silent mock, never audio output. The local archives matched 126 installed runtime/style/type file bytes and all 24 published release attachments were independently verified.
