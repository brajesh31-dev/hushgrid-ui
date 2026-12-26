# Rewind Folio / Replay Buffer

[Standalone demonstration](index.html) · [Runtime](replay-buffer.js) · [Styles](replay-buffer.css) · [Package manifest](package.json) · [Design direction](../DESIGN.md)

Rewind Folio uses an original manga reel keeper and physical data-film reel. Rotation follows the actual replay position, and the active film frame and speech bubble reflect reconstructed events.

## Contents

- [Integration and mounting](#integration-and-mounting)
- [Data and event contract](#data-and-event-contract)
- [Operation and implementation notes](#operation-and-implementation-notes)
- [Verification](#verification)
- [Distribution and assets](#distribution-and-assets)

## Integration and mounting

The reference is an independently served HTML page with one native DOM control and no runtime dependencies. Copy the entire main element from [index.html](index.html), preserve all required internal IDs and asset paths, and load its companion stylesheet and classic deferred script through the page head. The runtime is an immediately invoked function that looks up `#replay-buffer` once; it is not an exported component class, module, registration function, or custom element. Loading it before the host exists without `defer` will return early. It does not automatically mount new hosts later.

```html
<link rel="stylesheet" href="replay-buffer.css">
<!-- Use the complete <main id="replay-buffer"> from index.html here. -->
<script>
document.addEventListener('hushgrid-replay-change', event => {
  if (event.target.id !== 'replay-buffer') return;
  const snapshot = event.detail;
  console.log(snapshot);
});
</script>
<script src="replay-buffer.js" defer></script>
```

The event listener above is suitable for fictional demonstration data. Real applications should use an explicit consumer handler rather than logging potentially private content. The sample markup is an integration outline, not a replacement for the actual required host markup. See the linked complete page for every element. Register listeners before the deferred script initializes if you need the initial state. Keep one such host per document: the first matching root is used and page-level styling is not a scoped Web Component stylesheet. Separate iframes or standalone pages are preferable for embedding multiple copies. There is no public teardown, dynamic schema injection, or mount/unmount lifecycle API.

## Data and event contract

The root dispatches a bubbling `CustomEvent` named **`hushgrid-replay-change`**. Treat its detail as an observation of the control, not a writable model reference; the supported input surface is the shipped native controls. An event may represent a fresh render with the same values, not just a change. There is no cancellation contract.

| Detail property | Type and meaning |
| --- | --- |
| `time`, `duration` | Integer model seconds, 0–24; duration fixed 24. |
| `queued`, `processed` | Numeric reconstructed packet counts. |
| `online` | Boolean relay state at the selected time. |
| `playing` | Boolean transport state at the instant of dispatch. |

## Operation and implementation notes

### Deterministic reconstruction

This self-contained recorder has eight immutable fictional events at seconds 2, 5, 8, 10, 13, 16, 19 and 22 over a 24-second clock. A snapshot always starts from queued 0, processed 0, online true and applies events at or before the selected time, accumulating their queue/processed delta, replacing relay state when specified, and tracking latest story text. This reconstruction makes backward seeking deterministic rather than trying to undo arbitrary mutations.

At 00:10 six packets are queued, one processed, relay offline; at 00:22 the final values are queued 1, processed 8 and Online. Seek Home for the beginning and End for 24. Previous/next event seeks to strictly earlier/later event times, with beginning/end fallback; clicking a specific event button jumps directly. Reset pauses, restores 1×, and seeks to 0. No external recording, actual packets, ingestion, playback media stream or recording import exists.

### DOM and timing

The original main contains `#position` range min 0 max 24 step 1, `#play`, `#previous`, `#next`, `#speed` select (1, 2, 4), `#reset`, `#events` container, `#clock`, `#queued`, `#processed`, `#relay`, `#current`, `#reel` and `#queue-meter`. Leave dynamic event container empty. Every event becomes a native button with time and text. Position input pauses playback before rounding/clamping a new valid second. The animation frame clock accumulates delta multiplied by speed, increments in whole seconds and preserves remainder between frames. Speed changes affect subsequent accumulation without issuing their own render event. Pausing clears elapsed fractional accumulation; it is not an absolute wall-clock service. Playback stops when it reaches 24 and on visibility change to hidden. Starting from the end seeks to zero first.

The event can occur once with playing true at 24 then again with false after transport stops; restarting at the end can first dispatch a zero-time paused snapshot. Consumers should tolerate these valid intermediate observations and not assume exactly one event per interaction.

### Visual interpretation and accessible input

The reel applies `--reel-angle` as time × 32 degrees. Queue-meter width is derived from the queue count over eight, not from transport progress. The root's `data-online` and `data-playing` distinguish link and transport conditions. Past event buttons receive the past class; latest obtains aria-current=step. The live speech status changes only when latest recorded message changes, not on every second. The range aria-valuetext conveys formatted time and duration; Play toggles aria-pressed and text. Use native Tab, range arrow/Home/End, selects and event buttons to get functionality independent of image. Reduced-motion styling removes animation/transition while seeking still updates actual values.

### Troubleshooting and boundaries

If playback seems stopped after backgrounding, revisit and press Play: the visibility handler intentionally pauses without automatically restarting. If a next or previous button reaches a non-event boundary, that is expected fallback to 24 or zero. At arbitrary seconds the last event state remains until another event occurs; do not interpret unchanged metrics as failure. The event log is private closure state, so applications cannot pass their own event array or alter duration via public API. If integrating a real recorder, build an intentional data interface instead of manipulating its text outputs.

## Verification

The existing [browser test source](../tools/verify.cjs) exercises this demonstration at 930, 390 and 320 CSS pixels, including reduced motion at 320. Its relevant assertions cover:

- Select 00:10 frame and verify reconstructed queue/processed/relay values and 320-degree reel angle.
- Home, next event, 4× play and pause retained position, End, previous event and reset.
- Illustration decoded, no horizontal overflow and no reported page errors.

This documentation pass checked the runtime with Node syntax validation, inspected the exact existing implementation and page, and verified relative source and asset links. That is not a new browser run, an accessibility certification, an online security assessment, or a registry publication. The checked-in browser test is a reference for future execution, not evidence that it ran in this pass.

## Distribution and assets

- Reserved package identity: `@brajesh31-dev/hushgrid-replay-buffer` (0.1.0 in this baseline manifest). No publication is asserted by this guide.
- Code entry: [replay-buffer.js](replay-buffer.js). The current package main points at the DOM IIFE; importing it in Node or an SSR environment without a document is not supported.
- Demo files and styles: [index.html](index.html), [replay-buffer.css](replay-buffer.css).
- Existing illustration files: [reel-keeper.webp](assets/reel-keeper.webp).
- Original code: [LICENSE](LICENSE). Existing artwork is kept separate from code-only redistribution.

Use the repository's source files directly to develop locally. The baseline manifest includes illustration files, and the existing [archive verifier](../tools/verify-pack.sh) expects those assets in archives. It therefore describes artist-inclusive demo archives, not a verified code-only distribution. Any future approved public code-only package must use an explicitly reviewed file allowlist, keep artwork out of the artifact, and verify the actual tarball contents and installation before giving install instructions. A code-only deployment needs its own authorized or independently created assets at the demo's expected paths, or a deliberate adaptation of that original markup. Do not infer publication, asset rights, or completed package validation from the package name alone.
