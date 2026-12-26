# Courier Cut / Packet Route

[Standalone demonstration](index.html) · [Runtime](packet-route.js) · [Styles](packet-route.css) · [Package manifest](package.json) · [Design direction](../DESIGN.md)

Interactive manga courier: route calculation, physical relay-gate controls, three illustrated reactions and reversible ink choreography.

## Contents

- [Integration and mounting](#integration-and-mounting)
- [Data and event contract](#data-and-event-contract)
- [Operation and implementation notes](#operation-and-implementation-notes)
- [Verification](#verification)
- [Distribution and assets](#distribution-and-assets)

## Integration and mounting

The reference is an independently served HTML page with one native DOM control and no runtime dependencies. Copy the entire main element from [index.html](index.html), preserve all required internal IDs and asset paths, and load its companion stylesheet and classic deferred script through the page head. The runtime is an immediately invoked function that looks up `#packet-route` once; it is not an exported component class, module, registration function, or custom element. Loading it before the host exists without `defer` will return early. It does not automatically mount new hosts later.

```html
<link rel="stylesheet" href="packet-route.css">
<!-- Use the complete <main id="packet-route"> from index.html here. -->
<script>
document.addEventListener('hushgrid-route-change', event => {
  if (event.target.id !== 'packet-route') return;
  const snapshot = event.detail;
  console.log(snapshot);
});
</script>
<script src="packet-route.js" defer></script>
```

The event listener above is suitable for fictional demonstration data. Real applications should use an explicit consumer handler rather than logging potentially private content. The sample markup is an integration outline, not a replacement for the actual required host markup. See the linked complete page for every element. Register listeners before the deferred script initializes if you need the initial state. Keep one such host per document: the first matching root is used and page-level styling is not a scoped Web Component stylesheet. Separate iframes or standalone pages are preferable for embedding multiple copies. There is no public teardown, dynamic schema injection, or mount/unmount lifecycle API.

## Data and event contract

The root dispatches a bubbling `CustomEvent` named **`hushgrid-route-change`**. Treat its detail as an observation of the control, not a writable model reference; the supported input surface is the shipped native controls. An event may represent a fresh render with the same values, not just a change. There is no cancellation contract.

| Detail property | Type and meaning |
| --- | --- |
| `origin`, `destination` | String node identifiers A–F. |
| `blocked` | String array of disabled node IDs, in insertion order. |
| `path` | Node identifier array in traversal order, empty when disconnected. |
| `latency` | Number: total model weight in milliseconds; null if no route. |

## Operation and implementation notes

### The route model

The six named nodes are Aster, Braid, Cinder, Dusk, Echo and Flux. Ten undirected weighted edges are hard-coded; the local Dijkstra-style algorithm selects the lowest total nonnegative weight from the unvisited, unblocked nodes. It is not a network request or a real latency measurement. Endpoints that are themselves blocked cannot be traversed; a permitted endpoint can route to itself at zero cost. The initial A → F route goes through B and D with total 41 ms. Disable Braid and it instead routes A → C → E → F at 43 ms. With Braid and Cinder both disabled, A cannot reach F. The reverse button swaps the actual selected values while preserving exclusions; Restore all relays empties the exclusion set without changing those values.

### Required markup and ownership

Retain the `#origin` and `#destination` selects (initially empty), `#nodes` container, and SVG `#routes` with its 600 × 330 viewBox. The script populates these once with known data, creates ten edge lines and a pulse polyline, and positions six native buttons. Do not prepopulate their options, nodes or SVG edges. Keep `#reverse`, `#restore`, `#route`, `#latency`, `#count` and `#sound`. The `.story` element requires `#courier`, `#scene-name`, `#story-line`, `.panel-no` and `.impact`. It is the script's own composition, not a separate carousel. The script produces the event on initialization and every update; the event references copied arrays, not internal state. Dispatching a native change event after setting a known select value lets the same event path handle application-triggered endpoint changes.

### Scene choreography, access and constraints

`data-state` on the root is connected or disconnected. The story's `data-scene` is normal, detour or blocked: detour compares actual latency against a separately calculated unobstructed route for the same endpoints, rather than merely checking whether a relay is disabled. The three original illustrations, captions, alt text, speech and GO!/SWERVE!/STOP! effects remain aligned to these states. SVG edges have active and blocked classes, and the pulse follows actual node coordinates. For direct input a fresh class restarts a short scene animation; reduced-motion CSS suppresses nonessential motion without changing the route itself.

Tab through endpoints and relay buttons; select with the native dropdown or press Space/Enter on a relay to toggle it. `aria-pressed` means a relay is offline, not selected along the route. The route and latency readout is polite live text, so connectivity is understandable without the pulse. Optional existing sound checkbox is off by default; it is not needed for operation. No audio is generated or played by this documentation pass.

### Troubleshooting

If the diagram has nodes but no highlighted line, check the actual endpoint and offline states before changing CSS. If edges and buttons duplicate, ensure one script load and no manually inserted dynamic children. Missing courier reactions indicate incorrect relative asset paths or missing story sub-elements. The route function is private; don't call an imaginary `shortestRoute` global or invent routing setter methods. Real network data or arbitrary topology support needs a separate implementation.

## Verification

The existing [browser test source](../tools/verify.cjs) exercises this demonstration at 930, 390 and 320 CSS pixels, including reduced motion at 320. Its relevant assertions cover:

- Initial and detour path and latency; block both neighboring relays and assert the no-route state.
- Keyboard relay toggle, restore, reverse and same-origin path; scene asset decode and active SVG edges.
- Reduced-motion pulse animation disabled, viewport fit, and no page errors.
- The baseline suite opts into the optional sound control; a revised silent cue mock is maintained by the repository integration work. This documentation pass did not execute audio or run either browser suite.

This documentation pass checked the runtime with Node syntax validation, inspected the exact existing implementation and page, and verified relative source and asset links. That is not a new browser run, an accessibility certification, an online security assessment, or a registry publication. The checked-in browser test is a reference for future execution, not evidence that it ran in this pass.

## Distribution and assets

- Reserved package identity: `@brajesh31-dev/hushgrid-packet-route` (0.1.0 in this baseline manifest). No publication is asserted by this guide.
- Code entry: [packet-route.js](packet-route.js). The current package main points at the DOM IIFE; importing it in Node or an SSR environment without a document is not supported.
- Demo files and styles: [index.html](index.html), [packet-route.css](packet-route.css).
- Existing illustration files: [courier-run.webp](assets/courier-run.webp), [courier-detour.webp](assets/courier-detour.webp), [courier-blocked.webp](assets/courier-blocked.webp).
- Original code: [LICENSE](LICENSE). Existing artwork is kept separate from code-only redistribution.

Use the repository's source files directly to develop locally. The baseline manifest includes illustration files, and the existing [archive verifier](../tools/verify-pack.sh) expects those assets in archives. It therefore describes artist-inclusive demo archives, not a verified code-only distribution. Packet Route is source-gallery-only in the current distribution plan: its runtime hardcodes the three changing illustration paths, so no separate code-only package for this control is claimed or prepared by this guide. Keep the existing demonstration and artwork intact. Do not infer publication, asset rights, or completed package validation from the package name alone.
