# Dispatch Chute / Dispatch Queue

[Standalone demonstration](index.html) · [Runtime](dispatch-queue.js) · [Styles](dispatch-queue.css) · [Package manifest](package.json) · [Design direction](../DESIGN.md)

Dispatch Chute depicts an original manga apprentice and uses physical waiting tickets and a sealed envelope moving along the actual worker progress track. Pause freezes the letter; cancel and requeue change real job state.

## Contents

- [Integration and mounting](#integration-and-mounting)
- [Data and event contract](#data-and-event-contract)
- [Operation and implementation notes](#operation-and-implementation-notes)
- [Verification](#verification)
- [Distribution and assets](#distribution-and-assets)

## Integration and mounting

The reference is an independently served HTML page with one native DOM control and no runtime dependencies. Copy the entire main element from [index.html](index.html), preserve all required internal IDs and asset paths, and load its companion stylesheet and classic deferred script through the page head. The runtime is an immediately invoked function that looks up `#dispatch-queue` once; it is not an exported component class, module, registration function, or custom element. Loading it before the host exists without `defer` will return early. It does not automatically mount new hosts later.

```html
<link rel="stylesheet" href="dispatch-queue.css">
<!-- Use the complete <main id="dispatch-queue"> from index.html here. -->
<script>
document.addEventListener('hushgrid-queue-change', event => {
  if (event.target.id !== 'dispatch-queue') return;
  const snapshot = event.detail;
  console.log(snapshot);
});
</script>
<script src="dispatch-queue.js" defer></script>
```

The event listener above is suitable for fictional demonstration data. Real applications should use an explicit consumer handler rather than logging potentially private content. The sample markup is an integration outline, not a replacement for the actual required host markup. See the linked complete page for every element. Register listeners before the deferred script initializes if you need the initial state. Keep one such host per document: the first matching root is used and page-level styling is not a scoped Web Component stylesheet. Separate iframes or standalone pages are preferable for embedding multiple copies. There is no public teardown, dynamic schema injection, or mount/unmount lifecycle API.

## Data and event contract

The root dispatches a bubbling `CustomEvent` named **`hushgrid-queue-change`**. Treat its detail as an observation of the control, not a writable model reference; the supported input surface is the shipped native controls. An event may represent a fresh render with the same values, not just a change. There is no cancellation contract.

| Detail property | Type and meaning |
| --- | --- |
| `waiting` | Array of job objects `{id:number,name:string}`, execution order. |
| `current` | Current job object or null. |
| `history` | Array of job objects plus state Completed or Cancelled. |
| `running`, `paused` | Boolean transport flags. |

## Operation and implementation notes

### Worker transitions

The fictional local queue starts with Index archive, Render thumbnail and Verify manifest. At most twenty total jobs are retained across waiting, active and outcome history; this is not just the length of waiting. Names are trimmed, blank names rejected and the original input markup limits typed length to 40 characters. IDs increment locally and are not stable persistence keys. A waiting job can move up or down one position within bounds, or be cancelled into history. Requeue on a cancelled outcome removes it from history and appends the same id/name to waiting. Completed jobs cannot requeue via provided UI.

Starting shifts first waiting job into current, sets a three-second remaining duration and requests animation frames. The native progress value reflects elapsed percentage rounded down; completion records a distinct Completed outcome and starts next only while actively processing. Pause clears animation frame scheduling and preserves remaining duration. Resume continues, while cancelling removes current and records Cancelled. Cancelling while running advances to next if one exists; cancelling while paused does not start another. Visibility changes to hidden pause active processing and do not automatically resume. Reset clears history and active job, cancels scheduled frames, restores three sample jobs and clears input.

### Host and event timing

Keep `#jobs` ordered list, `#history` unordered list, `#waiting`, `#current`, `#worker-state`, `#progress` native progress, `#percent` output, `.capsule`, `#run`, `#pause`, `#cancel-active`, `#add` form with required `#name`, `#reset`, `#status`, `#story-line`. The runtime replaces dynamic list contents at each refresh. It builds accessible action buttons per job and has focus recovery keyed by job id/action identifier. Actions on boundary rows are disabled. Event detail is reconstructed as copies of jobs; it excludes progress percent and remaining time. Per-frame paint updates the progress/control geometry without dispatching queue-change, so use the actual native progress value for a local observed progress display, not event cadence.

Not every event means processing began; add, reset, waiting reorder, cancel, and requeue all refresh. Programmatically editing the job list or progress does not change the local queue. Use the form and native events or supplied buttons in an integration, rather than trying to access private local arrays or fake a work result. There is no real asynchronous job runner, concurrency setting, worker thread or external service.

### State-driven paper interaction and access

A three-second progress drives the visible envelope along the track, left from 15 to 84 percent and top from 38 to 20 percent. Idle/no-current hides the capsule. Root data-worker is idle, running or paused, and story speech mirrors active state. Paused shows the letter frozen with Resume; idle shows pending or complete guidance. The reduced-motion style additionally fixes the capsule position rather than removing the actual progress readout. Native progress has accessible name Active job progress. Form submission, buttons, status messages and distinct labels for jobs support keyboard. If focus was on a replaced action button, refresh attempts to focus its replacement by key, otherwise start if enabled or name input. Duplicate names are allowed, so use the unique internal id to distinguish them rather than labels alone.

### Troubleshooting

Start is disabled when there is no waiting work, or the queue is running or paused. Use Resume when paused. A full 20-job model requires reset or other supported management; moving completed jobs or adding history deletion isn't a supported operation. Waiting cancellation can be reversed with Requeue, but only completed/cancelled outcomes are represented; no remote job has been affected. The progress number can change independently of event delivery, so a snapshot subscriber must not infer processing speed from event frequency. Background tabs pause intentionally. The sample's three seconds do not estimate network job duration.

## Verification

The existing [browser test source](../tools/verify.cjs) exercises this demonstration at 930, 390 and 320 CSS pixels, including reduced motion at 320. Its relevant assertions cover:

- Reorder Verify manifest twice to the first spot; cancel/requeue waiting jobs and add a new job.
- Start, wait for progress, pause and prove frozen value, resume until completion.
- Cancel active next job, assert next selection/outcome, reset and viewport checks.

This documentation pass checked the runtime with Node syntax validation, inspected the exact existing implementation and page, and verified relative source and asset links. That is not a new browser run, an accessibility certification, an online security assessment, or a registry publication. The checked-in browser test is a reference for future execution, not evidence that it ran in this pass.

## Distribution and assets

- Reserved package identity: `@brajesh31-dev/hushgrid-dispatch-queue` (0.1.0 in this baseline manifest). No publication is asserted by this guide.
- Code entry: [dispatch-queue.js](dispatch-queue.js). The current package main points at the DOM IIFE; importing it in Node or an SSR environment without a document is not supported.
- Demo files and styles: [index.html](index.html), [dispatch-queue.css](dispatch-queue.css).
- Existing illustration files: [dispatch-apprentice.webp](assets/dispatch-apprentice.webp).
- Original code: [LICENSE](LICENSE). Existing artwork is kept separate from code-only redistribution.

Use the repository's source files directly to develop locally. The baseline manifest includes illustration files, and the existing [archive verifier](../tools/verify-pack.sh) expects those assets in archives. It therefore describes artist-inclusive demo archives, not a verified code-only distribution. Any future approved public code-only package must use an explicitly reviewed file allowlist, keep artwork out of the artifact, and verify the actual tarball contents and installation before giving install instructions. A code-only deployment needs its own authorized or independently created assets at the demo's expected paths, or a deliberate adaptation of that original markup. Do not infer publication, asset rights, or completed package validation from the package name alone.
