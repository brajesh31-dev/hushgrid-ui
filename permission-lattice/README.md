# Permission Lattice

Keycard Gate uses an original manga gatekeeper, physical role cards that slide into the rack, and explicit allow/deny ink stamps tied to actual effective permissions.

Preview the effective policy of three fictional roles across five independent capabilities. Each role keycard activates its grants. A capability's explicit Allow or Deny overrides inherited grants; without a grant or override, access is denied. Every decision identifies its source. Clear overrides leaves the roles unchanged. Restore example returns to Viewer only.

## Install (planned name, not yet on npm)

`npm install @brajesh31-dev/hushgrid-permission-lattice`

Use `npm pack ./permission-lattice` and install the local archive, or serve this component's folder. No dependencies, access enforcement or external calls. This is a policy editor preview, **not** an authorization system.

Tab through role checkboxes and native override selectors. Decisions have text labels and source explanations; colors supplement the labels. Reduced motion disables card transitions.

Listen for the bubbling `hushgrid-policy-change` event. It contains active role names, override values and computed decision objects (allowed and reason).

Artwork: original generated manga gatekeeper with keycard rack.
