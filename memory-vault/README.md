# Cartridge Press / Memory Vault

[Standalone demonstration](index.html) · [Runtime](memory-vault.js) · [Styles](memory-vault.css) · [Package manifest](package.json) · [Design direction](../DESIGN.md)

Cartridge Press depicts an original manga engineer and uses physical illustrated cartridge slots that insert, release and count actual allocations. The speech panel reflects exact remaining capacity.

## Contents

- [Integration and mounting](#integration-and-mounting)
- [Data and event contract](#data-and-event-contract)
- [Operation and implementation notes](#operation-and-implementation-notes)
- [Verification](#verification)
- [Distribution and assets](#distribution-and-assets)

## Integration and mounting

The reference is an independently served HTML page with one native DOM control and no runtime dependencies. Copy the entire main element from [index.html](index.html), preserve all required internal IDs and asset paths, and load its companion stylesheet and classic deferred script through the page head. The runtime is an immediately invoked function that looks up `#memory-vault` once; it is not an exported component class, module, registration function, or custom element. Loading it before the host exists without `defer` will return early. It does not automatically mount new hosts later.

```html
<link rel="stylesheet" href="memory-vault.css">
<!-- Use the complete <main id="memory-vault"> from index.html here. -->
<script>
document.addEventListener('hushgrid-allocation-change', event => {
  if (event.target.id !== 'memory-vault') return;
  const snapshot = event.detail;
  console.log(snapshot);
});
</script>
<script src="memory-vault.js" defer></script>
```

The event listener above is suitable for fictional demonstration data. Real applications should use an explicit consumer handler rather than logging potentially private content. The sample markup is an integration outline, not a replacement for the actual required host markup. See the linked complete page for every element. Register listeners before the deferred script initializes if you need the initial state. Keep one such host per document: the first matching root is used and page-level styling is not a scoped Web Component stylesheet. Separate iframes or standalone pages are preferable for embedding multiple copies. There is no public teardown, dynamic schema injection, or mount/unmount lifecycle API.

## Data and event contract

The root dispatches a bubbling `CustomEvent` named **`hushgrid-allocation-change`**. Treat its detail as an observation of the control, not a writable model reference; the supported input surface is the shipped native controls. An event may represent a fresh render with the same values, not just a change. There is no cancellation contract.

| Detail property | Type and meaning |
| --- | --- |
| `capacity` | Number, fixed at 20 units. |
| `used`, `free` | Numeric allocated and remaining units. |
| `allocation` | Plain object with numeric capture, analysis and cache quantities. |

## Operation and implementation notes

### Shared capacity semantics

Twenty fictional cartridges are available across Capture, Analysis and Cache channels. Initial quantities are 3, 3 and 2, for 8 allocated and 12 free. Each change recomputes the maximum of the current channel as its current allocation plus unallocated capacity. If Capture grows to 15, the vault is full: Analysis remains 3 and Cache 2, with no ability to increase either until some allocation is released. Release Capture sets only its quantity to zero and moves focus to its slider once the release button disables. Then Analysis can grow to 18 regardless of the old maximum. Restore defaults returns exactly 3/3/2, not all zeros.

Each render lays out cell labels from channel totals in insertion order and fills unused cells with a center dot. The visual bank is a derived display, not a drag-and-drop arrangement or physical memory manager. There is no storage allocation, persistence, byte unit, external server, or user-defined channel API.

### Host structure and interaction

Keep empty `#cells` and `#controls` containers; the runtime inserts twenty cell spans and one section for each channel, with native range input, associated label/output and Release button. Each range starts at minimum zero, step one, and receives a current max from the model. IDs are `allocate-capture`, `allocate-analysis`, `allocate-cache` and corresponding `capture-units`, `analysis-units`, `cache-units` outputs. Other dependencies are `#available`, `#summary`, `#story-line` and `#reset`. Output/event listeners observe the current allocation after rendering; no public setter exists. If an application simulates an input, assign a valid value within the current range then send a native input event; the render clamps it against capacity and other channel usage.

### Visual states and inclusive handling

The bank's `data-kind` values distinguish capture, analysis, cache and free. The rack uses C, A, K and dot marks as well as color. The root's `data-full` becomes true at free zero and the engineer asks to release a cartridge. One remaining slot results in singular guidance, larger counts use the actual free quantity. The live summary reports both allocation and remaining capacity. Numeric outputs and aria-valuetext describe unit count and available cap, supporting interaction without seeing the cartridge animation. Native sliders support arrow keys, Home/End, pointer and touch. Release is disabled for an empty channel. Reduced-motion CSS removes transition/animation without removing state.

### Troubleshooting and invariant checks

A slider that cannot advance is normally hitting the actual shared cap; check the free count and release a different service. Release is disabled at zero, intentionally. If the bank and slider disagree, ensure event handling used input and not a direct edit of an output element. Treat every snapshot as capacity = used + free and used = sum(allocation). Do not derive allocations from the CSS cell colors or replicate the value by inspecting pixels. The visual slots are hidden from assistive technology because the numeric outputs are the meaningful alternative. A host adaptation should preserve names, status semantics, and the release focus behavior.

## Verification

The existing [browser test source](../tools/verify.cjs) exercises this demonstration at 930, 390 and 320 CSS pixels, including reduced motion at 320. Its relevant assertions cover:

- Initial 8/20 with 12 free and image decode.
- Native End key fills shared capacity; other slider maximum adjusts, and an attempted increase at capacity stays bounded.
- Release Capture, grow Analysis to the newly available cap, reset to defaults; check cell kinds, status and viewport.

This documentation pass checked the runtime with Node syntax validation, inspected the exact existing implementation and page, and verified relative source and asset links. That is not a new browser run, an accessibility certification, an online security assessment, or a registry publication. The checked-in browser test is a reference for future execution, not evidence that it ran in this pass.

## Distribution and assets

- Reserved package identity: `@brajesh31-dev/hushgrid-memory-vault` (0.1.0 in this baseline manifest). No publication is asserted by this guide.
- Code entry: [memory-vault.js](memory-vault.js). The current package main points at the DOM IIFE; importing it in Node or an SSR environment without a document is not supported.
- Demo files and styles: [index.html](index.html), [memory-vault.css](memory-vault.css).
- Existing illustration files: [cartridge-engineer.webp](assets/cartridge-engineer.webp).
- Original code: [LICENSE](LICENSE). Existing artwork is kept separate from code-only redistribution.

Use the repository's source files directly to develop locally. The baseline manifest includes illustration files, and the existing [archive verifier](../tools/verify-pack.sh) expects those assets in archives. It therefore describes artist-inclusive demo archives, not a verified code-only distribution. Any future approved public code-only package must use an explicitly reviewed file allowlist, keep artwork out of the artifact, and verify the actual tarball contents and installation before giving install instructions. A code-only deployment needs its own authorized or independently created assets at the demo's expected paths, or a deliberate adaptation of that original markup. Do not infer publication, asset rights, or completed package validation from the package name alone.
