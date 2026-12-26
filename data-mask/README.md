# Ink Veil / Data Mask

[Standalone demonstration](index.html) · [Runtime](data-mask.js) · [Styles](data-mask.css) · [Package manifest](package.json) · [Design direction](../DESIGN.md)

Ink Veil uses an original manga archivist with a physical ink roller. The manuscript proof contains actual redacted ink strips and the speech panel reports exact redaction regions.

## Contents

- [Integration and mounting](#integration-and-mounting)
- [Data and event contract](#data-and-event-contract)
- [Operation and implementation notes](#operation-and-implementation-notes)
- [Verification](#verification)
- [Distribution and assets](#distribution-and-assets)

## Integration and mounting

The reference is an independently served HTML page with one native DOM control and no runtime dependencies. Copy the entire main element from [index.html](index.html), preserve all required internal IDs and asset paths, and load its companion stylesheet and classic deferred script through the page head. The runtime is an immediately invoked function that looks up `#data-mask` once; it is not an exported component class, module, registration function, or custom element. Loading it before the host exists without `defer` will return early. It does not automatically mount new hosts later.

```html
<link rel="stylesheet" href="data-mask.css">
<!-- Use the complete <main id="data-mask"> from index.html here. -->
<script>
document.addEventListener('hushgrid-mask-change', event => {
  if (event.target.id !== 'data-mask') return;
  const snapshot = event.detail;
  console.log(snapshot);
});
</script>
<script src="data-mask.js" defer></script>
```

The event listener above is suitable for fictional demonstration data. Real applications should use an explicit consumer handler rather than logging potentially private content. The sample markup is an integration outline, not a replacement for the actual required host markup. See the linked complete page for every element. Register listeners before the deferred script initializes if you need the initial state. Keep one such host per document: the first matching root is used and page-level styling is not a scoped Web Component stylesheet. Separate iframes or standalone pages are preferable for embedding multiple copies. There is no public teardown, dynamic schema injection, or mount/unmount lifecycle API.

## Data and event contract

The root dispatches a bubbling `CustomEvent` named **`hushgrid-mask-change`**. Treat its detail as an observation of the control, not a writable model reference; the supported input surface is the shipped native controls. An event may represent a fresh render with the same values, not just a change. There is no cancellation contract.

| Detail property | Type and meaning |
| --- | --- |
| `redacted` | String: exact derived preview/export content, including unmasked text. |
| `count` | Number: merged redaction-region count (not pattern-match multiplicity). |

## Operation and implementation notes

### Redaction pipeline

The editable original begins with a fictional sample: email operator@example.test, ID token ID-7XC21, and other lines. Email and ID rules initially enabled produce two replacement regions. The email rule is a practical case-insensitive pattern requiring a domain containing a dot; it is not an exhaustive email validator. ID rules match case-insensitive ID- followed by at least three ASCII letters or digits, bounded by word boundaries. The optional custom phrase is literal, case-sensitive, exact, and skipped when blank. Its regex metacharacters are escaped before matching.

Each enabled rule yields start/end offsets. The collection sorts start ascending and end descending; strictly overlapping matches merge into one range. Adjacent but nonoverlapping ranges stay separate. Each range becomes the literal string [REDACTED] in both the DOM and exported UTF-8 text. The script preserves plain text before and after ranges using text nodes, not innerHTML. Therefore a literal HTML fragment in a fictional input remains text. This preview is reversible because the original remains in the textarea. It is not deletion, anonymization, complete sensitive data detection, or encryption.

### Host input and event usage

Keep `#source` textarea (4000-character limit in demo markup), a single mask fieldset with the email/id/custom checkbox values, `#phrase` input (120-character demo limit), `#preview` pre, `#status`, `#masked`, `#story-line`, `#download`, `#reset`. The root's fieldset input query captures every input there, so additional unrelated controls should not be inserted into that fieldset. It listens to native input events rather than a generic change handler. Set a fictional source using the textarea then dispatch input to obtain a fresh snapshot; modifying the preview alone does not modify the exported text. Restore sample reestablishes the initial sample, clears phrase and turns only email/ID on.

The event never includes the original input as a separate property. However, redacted text may still contain sensitive strings not detected by the narrow rules. Do not log it to remote analytics, persist it automatically or share a result based only on mask count.

### Export and accessibility

Download creates a Blob from the latest exact derived text, produces a temporary object URL, clicks an anchor with suggested filename redacted-dispatch.txt, and revokes the URL after one second. The status says download requested, not completed. Browser download controls and user review remain responsible for actual saved file handling. The ink strip is a real replacement in the output, not a black overlay over the original string. Count uses singular/plural, root `data-masked` indicates at least one region, and archivist speech follows that count. Use native textarea editing, Tab, Space, and scroll the focusable preview. Live status announces the number of regions and reminds the operator to review. Reduced-motion CSS does not affect replacement output.

### Troubleshooting

If a string remains visible, verify the relevant checkbox and scope. Case differs for custom phrases; punctuation such as a.b is literal, not a regex wildcard. Example: using sample@example.test with a custom phrase example.test still reports one overlapping email region; independently repeated literal a.b phrases each count separately. Always inspect the final preview and downloaded text for unrecognized identifiers. Reset is local and reversible only by re-entering prior text; the demo has no undo history. The entire operation runs in-page but an embedding host's unrelated scripts can still read DOM fields.

## Verification

The existing [browser test source](../tools/verify.cjs) exercises this demonstration at 930, 390 and 320 CSS pixels, including reduced motion at 320. Its relevant assertions cover:

- Initial 2 regions, checkbox removes and restores email masking.
- Literal phrase a.b is matched twice as text; overlapping email/custom matches merge.
- Actual downloaded bytes match preview; sample restored and no page errors at tested widths.

This documentation pass checked the runtime with Node syntax validation, inspected the exact existing implementation and page, and verified relative source and asset links. That is not a new browser run, an accessibility certification, an online security assessment, or a registry publication. The checked-in browser test is a reference for future execution, not evidence that it ran in this pass.

## Distribution and assets

- Reserved package identity: `@brajesh31-dev/hushgrid-data-mask` (0.1.0 in this baseline manifest). No publication is asserted by this guide.
- Code entry: [data-mask.js](data-mask.js). The current package main points at the DOM IIFE; importing it in Node or an SSR environment without a document is not supported.
- Demo files and styles: [index.html](index.html), [data-mask.css](data-mask.css).
- Existing illustration files: [ink-archivist.webp](assets/ink-archivist.webp).
- Original code: [LICENSE](LICENSE). Existing artwork is kept separate from code-only redistribution.

Use the repository's source files directly to develop locally. The baseline manifest includes illustration files, and the existing [archive verifier](../tools/verify-pack.sh) expects those assets in archives. It therefore describes artist-inclusive demo archives, not a verified code-only distribution. Any future approved public code-only package must use an explicitly reviewed file allowlist, keep artwork out of the artifact, and verify the actual tarball contents and installation before giving install instructions. A code-only deployment needs its own authorized or independently created assets at the demo's expected paths, or a deliberate adaptation of that original markup. Do not infer publication, asset rights, or completed package validation from the package name alone.
