# Code-only distribution, installation and verification

## What ships, and what stays in the illustrated source gallery

Hushgrid UI contains eight existing local interactive manga-print controls across eight complete source directories and eleven original WebP illustrations. The original code is MIT. The public code-only package roster covers seven original JavaScript/CSS runtimes and source-derived event type declarations. Packet Route/Courier Cut remains source-gallery-only because its real three-scene state machine loads fixed WebP paths; no broken or artwork-bearing replacement is shipped. No original source, visual layout, media, sound or component behavior is changed by this preparation. The original gallery and local manifests remain available.

The archive contains exact runtime JS, CSS and types, a scoped license, generated package manifest, README and notice. The actual source has classic DOM enhancements, not empty custom elements or framework components. Import after the exact prescribed root markup exists, preserve the native controls and IDs, and supply consumer-owned imagery if needed. No bundled image, standalone HTML, audio, external font, gallery source or other media is included. Event declarations describe actual CustomEvent detail types only, not runtime exports. Source-specific input state and local browser APIs remain unchanged.

## Preview package scope

| Channel | Scope | Count |
|---|---|---:|
| GitHub Packages (eight public code-only previews verified) | @brajesh31-dev | 8 |
| Public npm personal (stage-ready only) | @brajesh31 | 8 |
| Public npm organization (stage-ready only) | @brajesh31-dev | 8 |
| Named umbrella and component GitHub prereleases (verified) | repository | 8 |

Version 0.1.0 is a preview. The umbrella and individual package archives are generated from the same pinned original runtime/style/type bytes. Use a registry-specific npm configuration and never commit credentials. The public npm registry is distinct from GitHub Packages even for the @brajesh31-dev scope. Actual public npm staging is deferred at the owner’s direction. An archive build or GitHub release is not proof of public npm publication.

## Exact eligible package entry points

| Control | Umbrella subpath | Individual GitHub install command |
|---|---|---|
| [Cartridge Press](../memory-vault/README.md) | `./memory-vault` | `npm install @brajesh31-dev/hushgrid-memory-vault@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Veil](../data-mask/README.md) | `./data-mask` | `npm install @brajesh31-dev/hushgrid-data-mask@0.1.0 --registry=https://npm.pkg.github.com` |
| [Rewind Folio](../replay-buffer/README.md) | `./replay-buffer` | `npm install @brajesh31-dev/hushgrid-replay-buffer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Seal Proof](../checksum-lens/README.md) | `./checksum-lens` | `npm install @brajesh31-dev/hushgrid-checksum-lens@0.1.0 --registry=https://npm.pkg.github.com` |
| [Keycard Gate](../permission-lattice/README.md) | `./permission-lattice` | `npm install @brajesh31-dev/hushgrid-permission-lattice@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dispatch Chute](../dispatch-queue/README.md) | `./dispatch-queue` | `npm install @brajesh31-dev/hushgrid-dispatch-queue@0.1.0 --registry=https://npm.pkg.github.com` |
| [Contract Stamp](../schema-forge/README.md) | `./schema-forge` | `npm install @brajesh31-dev/hushgrid-schema-forge@0.1.0 --registry=https://npm.pkg.github.com` |

Install only when that exact version is independently confirmed available on the target registry. Future personal npm uses @brajesh31; organization npm uses @brajesh31-dev. The source-gallery-only [Packet Route](../packet-route/README.md) is not a member of the code-only package roster.

```js
// Load the documented DOM before this browser-side import.
import "@brajesh31-dev/hushgrid-ui/memory-vault";
// In a bundler supporting stylesheet imports:
import "@brajesh31-dev/hushgrid-ui/memory-vault/style.css";
```

Use the exact [Memory Vault guide](../memory-vault/README.md) and root markup. This IIFE enhancer runs once, so do not assume custom-element lifecycle, multi-instance support with duplicate IDs, a mount export, or an imperative setter. The TypeScript contract supports event listeners for the actual bubbling names; it does not invent a JavaScript API. The same runtime and associated CSS are exported from the component package under its root and /style.css paths. Bundlers must keep the side-effect import. For browser-native loading use an import map or built bundle; ordinary bare npm specifiers are not resolved by the browser without such a configuration.

## Reproducible preparation

Use Node 24.24.0 and npm 11.21.3 and an exact verified source SHA. Choose a fresh output directory outside the checkout. The build packs offline, excludes all binary/gallery media, validates each allowlisted file digest, checks npm integrity and tar contents, installs all eight packages offline, and verifies original runtime/style/declaration bytes in both umbrella and individual installs.

```sh
node tools/prepare-code-only.mjs . /tmp/hushgrid-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/hushgrid-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/hushgrid-github brajesh31-dev github EXACT_SHA
```

The hosted archive workflow runs the actual event fixture tests against installed umbrella and individual JS/CSS in the original local documented markup, with original images serving only as test fixtures and not as archive contents. Packet Route is omitted from package mode but is covered by the separate full-source gallery and eight-control contract fixtures. All audio creation/playback is disabled in the contract suite; the original optional cue is tested using a silent invocation mock in the general gallery suite. The eight type declarations mirror actual event detail, and exact initial/action snapshots are versioned under fixtures/.

## GitHub release process

Publication was completed from exact commit `ca788e231eb003b45975344fa2ae2f0e5fec817c`: eight public GitHub Packages, eight named prereleases, 24 exact release asset digests, and all nine [publication workflow jobs](https://github.com/brajesh31-dev/hushgrid-ui/actions/runs/51966230350) passed. [Releases](https://github.com/brajesh31-dev/hushgrid-ui/releases) · [Durable staging-ready inventory](STAGING-INVENTORY.md). All 21 immutable GitHub-backed jsDelivr runtime/CSS/types matched exact reviewed source; public npm submission is still deferred and npm-backed CDN is not claimed.

The manual GitHub-only workflow requires successful gallery, documentation and staging-ready archives for the exact main commit. It publishes code-only versions to GitHub Packages with public access and preview tag. The umbrella prerelease is v0.1.0 and each original individual control has its own named component release tag and exact tarball/evidence/checksum attachments. Verify the real package listing and all release assets before reporting publication; reconcile any partial results before retrying.

## Official npm staging deferred

The archive workflow never submits to the public npm registry. The owner requested deferral because of package reservation capacity. When explicitly resumed, use the [official npm staged publication](https://docs.npmjs.com/staged-publishing/) workflow with available capacity. The account owner personally completes any required approvals and 2FA. Rebuild from the exact original release commit if CI artifacts expire and verify every archive digest against the durable inventory. Do not attempt to circumvent staging limits or claim registry availability from archive preparation.

## Safety, support and provenance

Only the original source software and derived event types are covered by the MIT license in archives. Existing illustrated source notices are preserved; no art or recording is distributed through the new packages. The UI controls represent fictional local routing and capacity models, not real network probes or permission enforcement. Redaction requires inspection before export; SHA-256 is comparison, not a claim of authenticity or proof of authorization. [Security policy](../SECURITY.md) · [Governance](governance.md) · [Privacy](privacy.md) · [Integration](integration.md). For bugs report exact archive identity, version and source SHA, with nonsensitive sample input and reproducible interaction details.
