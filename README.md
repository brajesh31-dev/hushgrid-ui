# Hushgrid UI

**Night Couriers** is an original printed-manga UI anthology with eight independently functioning controls for routing, capacity, redaction, replay, integrity, policy preview, job dispatch and validation. Illustrated characters speak and react to genuine state changes; folding relay gates, cartridges, ink strips, rotating film, seals, keycards, envelopes and proof stamps are functional control mechanisms. Each chapter includes dedicated original WebP artwork, HTML, CSS, JavaScript, usage guide and standalone package metadata.

[Interactive gallery](https://brajesh31-dev.github.io/hushgrid-ui/) · [Design principles](DESIGN.md)

| Control | Standalone demo | Directory |
| --- | --- | --- |
| Packet Route | [Demo](packet-route/index.html) | [Docs](packet-route/README.md) |
| Memory Vault | [Demo](memory-vault/index.html) | [Docs](memory-vault/README.md) |
| Data Mask | [Demo](data-mask/index.html) | [Docs](data-mask/README.md) |
| Replay Buffer | [Demo](replay-buffer/index.html) | [Docs](replay-buffer/README.md) |
| Checksum Lens | [Demo](checksum-lens/index.html) | [Docs](checksum-lens/README.md) |
| Permission Lattice | [Demo](permission-lattice/index.html) | [Docs](permission-lattice/README.md) |
| Dispatch Queue | [Demo](dispatch-queue/index.html) | [Docs](dispatch-queue/README.md) |
| Schema Forge | [Demo](schema-forge/index.html) | [Docs](schema-forge/README.md) |

## Local use

Serve the repository using `python -m http.server 8000` and open localhost:8000. Each control is dependency-free and runs independently. Build a package with `npm pack ./packet-route` (or another component directory) and install the resulting .tgz locally. Build the umbrella with `npm pack .`.

Planned umbrella registry command: `npm install @brajesh31-dev/hushgrid-ui`. **No packages have been staged or published to npm.** Individual README files document their intended package names.

## Verification

Run the browser and package checks using the pinned Playwright version in the workflow and `node tools/verify.cjs`, then `bash tools/verify-pack.sh`. GitHub Actions verifies before publishing Pages.

MIT license. Original generated art; no affiliation with any anime franchise.
