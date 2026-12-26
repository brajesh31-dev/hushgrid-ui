# Standalone integration and event contracts

Choose an existing chapter from the [eight-control catalog](../README.md#eight-controls). Each folder contains its own HTML, CSS, JavaScript, original illustrations and exact usage notes. These scripts enhance their standalone DOM, not a shared custom-element interface. Include the expected ID structure, load its script from the document and use an isolated same-origin document when showing multiple instances. Reusing markup IDs in the same document can cause lookup or event conflicts. An iframe is not a security guarantee against untrusted code.

## Local source usage

Serve the repository root on localhost, open an existing chapter index directly, and review its real native controls and visual feedback. Checksum Lens requires HTTPS or localhost for Web Crypto. The gallery dynamically resizes frames from their main content. A consumer may use the standalone page as a functional reference, but should not assume it exports a module/class or broadly typed setter.

```html
<iframe src="../packet-route/index.html" title="Fictional route planning demo" loading="lazy"></iframe>
```

The example URL is relative to a page in docs/; adjust it to your consumer document location. An event listener inside the component document can observe its root event. Bubbling does not automatically propagate across iframe document boundaries. If integrating into a larger app, establish an explicit trusted same-origin observation mechanism, without sending private data or turning a preview into a real remote operation.

## Existing event detail

| Source | Event | Actual detail | Boundary |
| --- | --- | --- | --- |
| [Packet Route](../packet-route/packet-route.js) | hushgrid-route-change | origin, destination, blocked, path, latency | Model node IDs/latency; null when no route |
| [Memory Vault](../memory-vault/memory-vault.js) | hushgrid-allocation-change | capacity, used, free, allocation | Copy of fictional shared budget |
| [Data Mask](../data-mask/data-mask.js) | hushgrid-mask-change | redacted, count | Redacted output only, potentially still sensitive |
| [Replay Buffer](../replay-buffer/replay-buffer.js) | hushgrid-replay-change | time, duration, queued, processed, online, playing | Local fictional reconstructed timeline |
| [Checksum Lens](../checksum-lens/checksum-lens.js) | hushgrid-checksum-change | digest, bytes, comparison | Boolean or null comparison; does not prove origin |
| [Permission Lattice](../permission-lattice/permission-lattice.js) | hushgrid-policy-change | roles, overrides, decisions | allowed and reason per capability; not security enforcement |
| [Dispatch Queue](../dispatch-queue/dispatch-queue.js) | hushgrid-queue-change | waiting, current, history, running, paused | Local timed simulated jobs only |
| [Schema Forge](../schema-forge/schema-forge.js) | hushgrid-validation-change | valid, syntax, checks | Per-field {key,passed}; source JSON not included |

Events may be emitted when rendering/restoring state as well as during interactions; consumers should read actual detail, not interpret every notification as an authorized new user commit. Copy mutable values if retaining your own history.

## Integration boundaries

- Retain native labels, visible focus, keyboard input, explicit refusal/error state and reduced motion.
- Use literal text and fictional sample data; local validation is not production authentication, redaction guarantee or remote authorization.
- Local source packs include illustrations; those are not original-code-only release artifacts. Seven independent chapters are selected for a separate original-code-only artifact review, excluding artwork/media; Packet Route remains source-only because it references original art in runtime. No public npm submission. See [release planning](release-planning.md).
- Do not enable or recreate sound/media in this maintenance. Existing optional cue source remains unchanged; verification is silent.

Read [privacy](privacy.md), [accessibility](accessibility.md), and [testing](testing.md).
