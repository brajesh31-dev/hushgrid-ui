# Keycard Gate / Permission Lattice

[Standalone demonstration](index.html) · [Runtime](permission-lattice.js) · [Styles](permission-lattice.css) · [Package manifest](package.json) · [Design direction](../DESIGN.md)

Keycard Gate uses an original manga gatekeeper, physical role cards that slide into the rack, and explicit allow/deny ink stamps tied to actual effective permissions.

## Contents

- [Integration and mounting](#integration-and-mounting)
- [Data and event contract](#data-and-event-contract)
- [Operation and implementation notes](#operation-and-implementation-notes)
- [Verification](#verification)
- [Distribution and assets](#distribution-and-assets)

## Integration and mounting

The reference is an independently served HTML page with one native DOM control and no runtime dependencies. Copy the entire main element from [index.html](index.html), preserve all required internal IDs and asset paths, and load its companion stylesheet and classic deferred script through the page head. The runtime is an immediately invoked function that looks up `#permission-lattice` once; it is not an exported component class, module, registration function, or custom element. Loading it before the host exists without `defer` will return early. It does not automatically mount new hosts later.

```html
<link rel="stylesheet" href="permission-lattice.css">
<!-- Use the complete <main id="permission-lattice"> from index.html here. -->
<script>
document.addEventListener('hushgrid-policy-change', event => {
  if (event.target.id !== 'permission-lattice') return;
  const snapshot = event.detail;
  console.log(snapshot);
});
</script>
<script src="permission-lattice.js" defer></script>
```

The event listener above is suitable for fictional demonstration data. Real applications should use an explicit consumer handler rather than logging potentially private content. The sample markup is an integration outline, not a replacement for the actual required host markup. See the linked complete page for every element. Register listeners before the deferred script initializes if you need the initial state. Keep one such host per document: the first matching root is used and page-level styling is not a scoped Web Component stylesheet. Separate iframes or standalone pages are preferable for embedding multiple copies. There is no public teardown, dynamic schema injection, or mount/unmount lifecycle API.

## Data and event contract

The root dispatches a bubbling `CustomEvent` named **`hushgrid-policy-change`**. Treat its detail as an observation of the control, not a writable model reference; the supported input surface is the shipped native controls. An event may represent a fresh render with the same values, not just a change. There is no cancellation contract.

| Detail property | Type and meaning |
| --- | --- |
| `roles` | Array of currently active role names. |
| `overrides` | Object keyed read, dispatch, retry, inspect, export; each inherit, allow or deny. |
| `decisions` | Object keyed capability, with `{allowed: boolean, reason: string}` for each. |

## Operation and implementation notes

### Policy decision model

Viewer grants read; Operator grants read, dispatch and retry; Auditor grants read, inspect and export. The initial selection is only Viewer, giving one of five capabilities. Each capability has independent override: allow or deny takes precedence over all role grants, inherit uses the union of active role grants, and lacking any applicable grant defaults to denied. No role has priority over another. With Viewer and Operator active there are three allowed capabilities; setting dispatch to deny lowers the count to two, setting export allow raises it to three. Clearing overrides restores inherited grants but preserves chosen roles. Restore example returns Viewer and all inherited overrides.

The reason in each decision is Explicit allow/deny, the granting role names joined by comma and space, or Default deny. New snapshots are calculated and dispatched at render; a caller can listen to the event but should never enforce actual access using an untrusted browser event. This is a fixed fictional policy preview only, not IAM, role management, actual authorization, backend enforcement, identity verification or an editable policy engine.

### Required host markup

Keep empty dynamic fieldset `#roles` with its legend, `#permissions` row container, `#role-count`, `#effective-count`, `#story-line`, `#clear`, `#reset`. The script inserts role labels with checkbox and grant-count text, and creates each capability row with the select whose id has override- prefix followed by key. Example: override-dispatch. The selectors have inherit, allow and deny options. All rows get data-capability so an integration can locate the correct capability without depending on visual order. Rows contain a native override selector and decision label, not a form submission. Role checkbox inputs are generated without explicit IDs or names, inside their labels; locate by label and scope to the correct host.

Native change handlers update local state. If setting a known override programmatically, assign the select value and dispatch its change event; changing `data-allowed` or badge text directly does not change the model. The script does not expose a role table argument or setter, and defaults, capabilities and grants are closure constants.

### Interaction, art and accessible output

Checked keycards get active class; a row's decision data-allowed string accompanies ALLOW/DENY and textual reason. The speech is No gate may open at zero, Every gate is open at five, and reports count in between. Effective count is live status, separate from the story and role count. Native checkboxes with labels and native selects allow Tab, Space and normal keyboard choice. A visually hidden legend groups the roles. Capability labels and explicit reasons avoid relying on just ink color. Reduced-motion styling suppresses keycard transitions while role membership stays equivalent.

### Troubleshooting and integration limits

If a grant appears not to take effect, look for an explicit deny override first. If a capability is allowed with no roles, look for explicit allow. Clearing an override does not clear role selections; restoring example does both. A blank set of roles defaults to all denied unless overridden. The decision structures are rebuilt each render, not a mutable internal policy. Duplicate role labels or controls usually mean script ran twice. For a real app, retain these explanations as UI patterns but obtain permissions from server-authoritative data and enforce authorization there. A user can alter all local page data, so client state must not become proof of entitlement.

## Verification

The existing [browser test source](../tools/verify.cjs) exercises this demonstration at 930, 390 and 320 CSS pixels, including reduced motion at 320. Its relevant assertions cover:

- Initial Viewer only, Operator grants, explicit deny and explicit allow.
- Clear overrides retains roles and restores inherited decisions; Auditor adds remaining grants.
- All five allowed speech, restore sample, artwork decode and no overflows.

This documentation pass checked the runtime with Node syntax validation, inspected the exact existing implementation and page, and verified relative source and asset links. That is not a new browser run, an accessibility certification, an online security assessment, or a registry publication. The checked-in browser test is a reference for future execution, not evidence that it ran in this pass.

## Distribution and assets

- Reserved package identity: `@brajesh31-dev/hushgrid-permission-lattice` (0.1.0 in this baseline manifest). No publication is asserted by this guide.
- Code entry: [permission-lattice.js](permission-lattice.js). The current package main points at the DOM IIFE; importing it in Node or an SSR environment without a document is not supported.
- Demo files and styles: [index.html](index.html), [permission-lattice.css](permission-lattice.css).
- Existing illustration files: [keycard-keeper.webp](assets/keycard-keeper.webp).
- Original code: [LICENSE](LICENSE). Existing artwork is kept separate from code-only redistribution.

Use the repository's source files directly to develop locally. The baseline manifest includes illustration files, and the existing [archive verifier](../tools/verify-pack.sh) expects those assets in archives. It therefore describes artist-inclusive demo archives, not a verified code-only distribution. Any future approved public code-only package must use an explicitly reviewed file allowlist, keep artwork out of the artifact, and verify the actual tarball contents and installation before giving install instructions. A code-only deployment needs its own authorized or independently created assets at the demo's expected paths, or a deliberate adaptation of that original markup. Do not infer publication, asset rights, or completed package validation from the package name alone.
