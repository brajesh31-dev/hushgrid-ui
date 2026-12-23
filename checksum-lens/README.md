# Checksum Lens

Seal Proof pairs an original manga technician with two printed hash slips. The actual checksum comparison stamps MATCH or DIFFER, and the character speech panel follows the result.

A real SHA-256 calculation and digest-comparison tool, staged as two paper proof slips and a comparison seal. Enter text or select a local file (up to 8 MiB), calculate the digest, and compare with an optional 64-character hexadecimal reference. Changing input clears the previous calculation and prevents stale asynchronous results from replacing the new state. Uppercase references compare correctly.

## Install (reserved name; not on npm)

`npm install @brajesh31-dev/hushgrid-checksum-lens`

Pack locally with `npm pack ./checksum-lens` and install the archive, or serve the standalone folder. HTTPS or localhost is required by Web Crypto. No dependencies, API calls or file uploads. The example computes the published SHA-256 value for the five UTF-8 bytes of "hello".

Native keyboard-editable controls and status announcements expose calculation and match states. Copy Digest uses the browser clipboard, with a manual-copy fallback. A match confirms matching bytes, not file origin or safety.

Bubbling event `hushgrid-checksum-change` includes digest, byte count and comparison (boolean or null).

Artwork: original generated manga seal technician.
