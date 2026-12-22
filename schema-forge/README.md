# Schema Forge

Edit JSON and validate it against a fictional dispatch contract: ID must be a nonempty string of at most 40 characters; priority must be an integer from 1–5; enabled must be Boolean; tags must be an array of up to five nonempty strings. All four fields are required; extra properties are preserved. Invalid syntax and wrong top-level shapes are distinguished from failing contract rules. Format valid JSON; only fully valid payloads can be downloaded. The four diagnostic bays reflect actual rule outcomes.

## Install (reserved name, not yet on npm)

`npm install @brajesh31-dev/hushgrid-schema-forge`

Use `npm pack ./schema-forge` to create a local archive or serve the component folder directly. No dependency, telemetry, or upload. This is a fixed four-rule sample validator, not a general JSON Schema implementation.

Native keyboard-editable text area, buttons, explicit pass/fail labels and status feedback. Focus indication and reduced motion are supported.

The bubbling `hushgrid-validation-change` event contains valid, syntax and rule results; it does not emit source JSON.

Artwork: original generated cyberpunk diagnostic chamber.
