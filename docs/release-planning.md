# Release planning and source review boundary

The source gallery is eight complete standalone chapters, with original local visual assets and existing MIT code notices. This maintenance preserves all source, visuals and behavior. The proposed distribution is **original code only**, not a copy of the original illustrative gallery or the current source-review archive. User approval to distribute verified original code does not imply rights to other materials. No public npm publication is asserted or authorized by this documentation.

## Reviewed intended scope

Seven chapters are candidates for code-only artifacts: Memory Vault, Data Mask, Replay Buffer, Checksum Lens, Permission Lattice, Dispatch Queue and Schema Forge. Packet Route remains source-only because its actual runtime refers directly to three dedicated scene artwork files. Its local gallery demo and behavior remain intact; do not remove its character panels or change behavior to force code-only release eligibility. The code-only set must not include gallery cover, chapter WebPs, media/audio, references to unauthorized sources or unrelated files. Any actual packaged entry should be usable under its documented limited source/integration contract and not claim full illustrated gallery parity.

## Gates

1. Pin exact source SHA and reviewed original-code paths and retain MIT notices.
2. Build clean separate code-only artifacts with explicit path allowlist and inspected contents; reject artwork/media or unexpected bytes and document gaps.
3. Check local installation without external lifecycle scripts, exact integrity/checksums, meaningful code behavior/contract and accurate manifest/version/description.
4. Keep existing gallery source and local source-review archive tests separate: their manifest files include artwork by design.
5. Verify actual authorized release metadata and downloadable assets before claiming published. npm registry staging/submission remains deferred; package names in gallery/install docs are planned, not public availability.

No implementation, release workflow, registry change, package manifest edit or asset upload is implied by this plan. See [testing](testing.md), [governance](governance.md) and [license](../LICENSE).
