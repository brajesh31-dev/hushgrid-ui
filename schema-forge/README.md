# Contract Stamp / Schema Forge

[Standalone demonstration](index.html) · [Runtime](schema-forge.js) · [Styles](schema-forge.css) · [Package manifest](package.json) · [Design direction](../DESIGN.md)

Contract Stamp uses an original manga typesetter and four real rule-bound proof stamps. Accepted, rejected and untested states drive the actual preview and speech bubble.

## Contents

- [Integration and mounting](#integration-and-mounting)
- [Data and event contract](#data-and-event-contract)
- [Operation and implementation notes](#operation-and-implementation-notes)
- [Verification](#verification)
- [Distribution and assets](#distribution-and-assets)

## Integration and mounting

The reference is an independently served HTML page with one native DOM control and no runtime dependencies. Copy the entire main element from [index.html](index.html), preserve all required internal IDs and asset paths, and load its companion stylesheet and classic deferred script through the page head. The runtime is an immediately invoked function that looks up `#schema-forge` once; it is not an exported component class, module, registration function, or custom element. Loading it before the host exists without `defer` will return early. It does not automatically mount new hosts later.

```html
<link rel="stylesheet" href="schema-forge.css">
<!-- Use the complete <main id="schema-forge"> from index.html here. -->
<script>
document.addEventListener('hushgrid-validation-change', event => {
  if (event.target.id !== 'schema-forge') return;
  const snapshot = event.detail;
  console.log(snapshot);
});
</script>
<script src="schema-forge.js" defer></script>
```

The event listener above is suitable for fictional demonstration data. Real applications should use an explicit consumer handler rather than logging potentially private content. The sample markup is an integration outline, not a replacement for the actual required host markup. See the linked complete page for every element. Register listeners before the deferred script initializes if you need the initial state. Keep one such host per document: the first matching root is used and page-level styling is not a scoped Web Component stylesheet. Separate iframes or standalone pages are preferable for embedding multiple copies. There is no public teardown, dynamic schema injection, or mount/unmount lifecycle API.

## Data and event contract

The root dispatches a bubbling `CustomEvent` named **`hushgrid-validation-change`**. Treat its detail as an observation of the control, not a writable model reference; the supported input surface is the shipped native controls. An event may represent a fresh render with the same values, not just a change. There is no cancellation contract.

| Detail property | Type and meaning |
| --- | --- |
| `valid` | Boolean, accepted object with all four rule checks passing. |
| `syntax` | Boolean whether JSON.parse succeeded, including non-object values. |
| `checks` | Array of four `{key:string,passed:boolean}` in contract order. |

## Operation and implementation notes

### Contract accepted by the demo

There are four own-property checks on a non-null JSON object that is not an array. ID must be a string, nonempty after trim, original length ≤40. Priority must be a number that is an integer from 1 to 5. Enabled must be a boolean, not the string true or a number. Tags must be an array of at most five strings, each nonempty after trim. Empty tags array is permitted by the actual every condition. Unknown extra object fields are not rejected; the accepted object is retained and exported without stripping extra fields. The sample is {id: "JOB-17", priority: 2, enabled: true, tags: ["archive", "night"]}. No general JSON Schema support, schema upload, arbitrary rule editing or remote-validation service exists.

Parsing and contract checks are separate: malformed text leads to syntax false, untested lamps and all checks false. Valid JSON such as [] or null leads to syntax true, but the contract object condition fails. A valid JSON object with one invalid field produces three passing checks and rejected status. Input validation runs on every native input event and initial sample/reset. The event contains only the booleans and key results, not the parsed document or raw input. A consumer requiring data should read current text and independently validate it at its trust boundary, not use a DOM event as authorization.

### Host, output and export

Retain `#payload` textarea (12000-character native max in shipped markup), `#format`, `#reset`, `#syntax`, `#result`, `#passed`, `#story-line`, `#download`, empty `#indicators` and `#rules` containers. The runtime creates a rule description/status and corresponding lamp for each rule. It keeps one validated data reference only when every check passes; each validation clears stale valid/data first. Format JSON is enabled for syntactically valid JSON including a rejected schema; formatting uses JSON.parse and JSON.stringify with two spaces indentation, then validates again. Formatted non-object values remain rejected. Restore sample resets actual textarea content and reruns checks.

Download is enabled only for accepted data and click handler independently guards against invalid state. It creates a JSON Blob with accepted input serialized using two-space indentation and a final newline, requests dispatch.json via a temporary anchor, and revokes object URL after one second. It does not preserve original whitespace or comment-like text (JSON comments invalid); parsed serialization may normalize numbers and duplicate-key behavior follows JSON.parse. Browser download requested is not proof of delivery or downstream acceptance. Never export private data merely because the four rules pass.

### Visual response and accessibility

Four lamps and proof stamps have data-state untested/pass/fail; text NOT TESTED, PASS and FAIL matches the symbol. Root data-valid is a string true/false. Typesetter speech distinguishes fully accepted, count accepted for an object, and not-ready manuscript for syntax/nonobject cases. The lamps are aria-hidden decorative redundancy; rule descriptions, status text and live syntax/result supply semantic alternatives. Textarea and buttons are native keyboard controls; image includes alt text. Format and Download disabled states prevent unsupported actions, while accessible textual result remains available. Reduced-motion CSS removes decorative transitions without changing validation.

### Troubleshooting and boundaries

If a valid-looking ID fails, check trimmed emptiness or original length, not just visual appearance. If priority fails with "3", remove quotes and use numeric integer. Enabled requires true or false as JSON literals. Tags must be an array; [""] fails while [] passes. Format enabled with Download disabled is expected for parseable but invalid objects. Invalid syntax prevents both formatting and download; edit quotes, brackets or trailing commas then inspect result. If text was directly assigned by host code, dispatch a native input event to refresh the model. Do not modify output stamps as a substitute for validation. Production dispatch needs server-authoritative full contract checks, not this fixed preview.

## Verification

The existing [browser test source](../tools/verify.cjs) exercises this demonstration at 930, 390 and 320 CSS pixels, including reduced motion at 320. Its relevant assertions cover:

- Initial valid sample and payload editing; syntax validity and individual contract rule states.
- Format accepted JSON and exercise rejection paths; confirm download enabled only for valid data.
- Inspect exported JSON, reset, image decode and viewport/error checks in existing suite.

This documentation pass checked the runtime with Node syntax validation, inspected the exact existing implementation and page, and verified relative source and asset links. That is not a new browser run, an accessibility certification, an online security assessment, or a registry publication. The checked-in browser test is a reference for future execution, not evidence that it ran in this pass.

## Distribution and assets

- Reserved package identity: `@brajesh31-dev/hushgrid-schema-forge` (0.1.0 in this baseline manifest). No publication is asserted by this guide.
- Code entry: [schema-forge.js](schema-forge.js). The current package main points at the DOM IIFE; importing it in Node or an SSR environment without a document is not supported.
- Demo files and styles: [index.html](index.html), [schema-forge.css](schema-forge.css).
- Existing illustration files: [contract-typesetter.webp](assets/contract-typesetter.webp).
- Original code: [LICENSE](LICENSE). Existing artwork is kept separate from code-only redistribution.

Use the repository's source files directly to develop locally. The baseline manifest includes illustration files, and the existing [archive verifier](../tools/verify-pack.sh) expects those assets in archives. It therefore describes artist-inclusive demo archives, not a verified code-only distribution. Any future approved public code-only package must use an explicitly reviewed file allowlist, keep artwork out of the artifact, and verify the actual tarball contents and installation before giving install instructions. A code-only deployment needs its own authorized or independently created assets at the demo's expected paths, or a deliberate adaptation of that original markup. Do not infer publication, asset rights, or completed package validation from the package name alone.
