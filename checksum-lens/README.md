# Seal Proof / Checksum Lens

[Standalone demonstration](index.html) · [Runtime](checksum-lens.js) · [Styles](checksum-lens.css) · [Package manifest](package.json) · [Design direction](../DESIGN.md)

Seal Proof pairs an original manga technician with two printed hash slips. The actual checksum comparison stamps MATCH or DIFFER, and the character speech panel follows the result.

## Contents

- [Integration and mounting](#integration-and-mounting)
- [Data and event contract](#data-and-event-contract)
- [Operation and implementation notes](#operation-and-implementation-notes)
- [Verification](#verification)
- [Distribution and assets](#distribution-and-assets)

## Integration and mounting

The reference is an independently served HTML page with one native DOM control and no runtime dependencies. Copy the entire main element from [index.html](index.html), preserve all required internal IDs and asset paths, and load its companion stylesheet and classic deferred script through the page head. The runtime is an immediately invoked function that looks up `#checksum-lens` once; it is not an exported component class, module, registration function, or custom element. Loading it before the host exists without `defer` will return early. It does not automatically mount new hosts later.

```html
<link rel="stylesheet" href="checksum-lens.css">
<!-- Use the complete <main id="checksum-lens"> from index.html here. -->
<script>
document.addEventListener('hushgrid-checksum-change', event => {
  if (event.target.id !== 'checksum-lens') return;
  const snapshot = event.detail;
  console.log(snapshot);
});
</script>
<script src="checksum-lens.js" defer></script>
```

The event listener above is suitable for fictional demonstration data. Real applications should use an explicit consumer handler rather than logging potentially private content. The sample markup is an integration outline, not a replacement for the actual required host markup. See the linked complete page for every element. Register listeners before the deferred script initializes if you need the initial state. Keep one such host per document: the first matching root is used and page-level styling is not a scoped Web Component stylesheet. Separate iframes or standalone pages are preferable for embedding multiple copies. There is no public teardown, dynamic schema injection, or mount/unmount lifecycle API.

## Data and event contract

The root dispatches a bubbling `CustomEvent` named **`hushgrid-checksum-change`**. Treat its detail as an observation of the control, not a writable model reference; the supported input surface is the shipped native controls. An event may represent a fresh render with the same values, not just a change. There is no cancellation contract.

| Detail property | Type and meaning |
| --- | --- |
| `digest` | String: lowercase 64-character SHA-256 digest of calculated bytes. |
| `bytes` | Number: length of actual input bytes, not character count. |
| `comparison` | Boolean for a valid reference match/mismatch; null for missing or invalid reference. |

## Operation and implementation notes

### What exactly is calculated

Text uses TextEncoder UTF-8 and file mode uses the browser File arrayBuffer. Both pass the same bytes to Web Crypto SHA-256, capped at 8 MiB. There is no server upload in this runtime. The example text hello calculates 2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824, five bytes. Whitespace and Unicode encoding matter; hello followed by a newline is a different byte sequence. The reference is trimmed, lowercased and validated as exactly 64 hexadecimal characters. Empty text is legal: it yields the SHA-256 empty-input digest e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855.

A valid comparison is a byte integrity indicator, not a digital signature, origin authentication, password hashing facility, or malware scan. Only obtain expected digests through trusted separate channels. This tool can confirm matching digests, not certify the source. File selection is limited to first chosen file, held in browser memory, and there is no file upload, file format parsing or storage.

### Mount and async behavior

Preserve the text/file radio group name mode, values text and file, `#text-box`, `#file-box`, `#text`, `#file`, `#expected`, `#calculate`, `#sample`, `#digest`, `#reference`, `#bytes`, `#copy`, `#seal-stamp`, `#story-line`, `#match`. The initial HTML includes hello and text mode; startup sets expected to the known reference then starts calculation. A change in mode, source text or local file increments an internal revision, clears digest, disables copy, and restores calculation. An in-flight result is discarded when its revision no longer matches, so it cannot replace a new input. Reference edits instead compare against the existing digest without rehashing. Repeated calculation clicks while processing are guarded.

The event fires only when a digest exists and compare runs, including changes to expected reference. No event is sent for idle invalidation or calculation errors alone. Consumers displaying digest validity elsewhere should observe source changes and status as well as the event; don't treat a previous event as proof for a new input. The root uses states idle, working, ready, match, mismatch and error. Ready means there is a digest but no reference. Compare with an invalid reference yields error and null comparison, yet the digest remains calculated. A copy request copies only the calculated digest. Clipboard results update the status without changing the comparison state.

### Visual/accessibility details and failure cases

Two printed slips expose calculated and normalized reference values, both labeled native output elements. The seal stamp is aria-hidden because the status text explains the actual comparison; the technician's speech follows state. Native radio navigation, editable text, file picker, explicit calculate and copy buttons work with keyboard. Text status is a live region; reduced-motion CSS removes decorative animations. For unavailable clipboard, manually select the displayed digest.

If calculation immediately reports an HTTPS/localhost error, serve from an appropriate secure context with Web Crypto present. A file above 8 MiB is rejected before reading, and text is checked after UTF-8 encoding. A missing selected file is an error, not an empty-text hash. Uppercase reference hex normalizes correctly; short or non-hex references do not compare. If a digest disappears after editing, recalculate instead of assuming stale cached value. Restore example selects text, restores hello and known reference, clears file, and immediately recalculates.

## Verification

The existing [browser test source](../tools/verify.cjs) exercises this demonstration at 930, 390 and 320 CSS pixels, including reduced motion at 320. Its relevant assertions cover:

- Initial hello digest and match stamp; mismatch from a different reference, uppercase reference match.
- Empty text clears stale result then calculates the canonical empty SHA-256.
- Local hello file computes the same digest, restore sample, image decode and viewport fit.

This documentation pass checked the runtime with Node syntax validation, inspected the exact existing implementation and page, and verified relative source and asset links. That is not a new browser run, an accessibility certification, an online security assessment, or a registry publication. The checked-in browser test is a reference for future execution, not evidence that it ran in this pass.

## Distribution and assets

- Reserved package identity: `@brajesh31-dev/hushgrid-checksum-lens` (0.1.0 in this baseline manifest). No publication is asserted by this guide.
- Code entry: [checksum-lens.js](checksum-lens.js). The current package main points at the DOM IIFE; importing it in Node or an SSR environment without a document is not supported.
- Demo files and styles: [index.html](index.html), [checksum-lens.css](checksum-lens.css).
- Existing illustration files: [seal-technician.webp](assets/seal-technician.webp).
- Original code: [LICENSE](LICENSE). Existing artwork is kept separate from code-only redistribution.

Use the repository's source files directly to develop locally. The baseline manifest includes illustration files, and the existing [archive verifier](../tools/verify-pack.sh) expects those assets in archives. It therefore describes artist-inclusive demo archives, not a verified code-only distribution. Any future approved public code-only package must use an explicitly reviewed file allowlist, keep artwork out of the artifact, and verify the actual tarball contents and installation before giving install instructions. A code-only deployment needs its own authorized or independently created assets at the demo's expected paths, or a deliberate adaptation of that original markup. Do not infer publication, asset rights, or completed package validation from the package name alone.
