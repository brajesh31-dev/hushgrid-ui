# Hushgrid UI — Night Couriers / manga anthology

A character-led printed manga anthology in indigo, ochre and warm cream. Each chapter presents a genuine local data task as a physical interaction: a courier's route and expression, cartridge insertion and release, ink redaction strips, film reels, comparison seals, sliding role keycards, travelling dispatch envelopes, and contract proof stamps. Every visual state is tied to actual computation or genuine user action, not a decorative animation behind a generic dashboard. Original character art is separate from native controls; captions and status carry real evidence, layout is responsive and interaction supports reversible paths and reduced motion.

![Anthology cover](art/night-couriers-cover.webp)

The Courier Cut prototype established the visual system: expressive original manga panels, bold editorial typography, tactile paper and real folding gate geometry. Each companion has an original character and independently designed physical mechanism. No existing anime artwork, character or soundtrack is copied. Current eight-control scope, artwork and chapter names are preserved.

## Design grammar

Cream is the substrate, dark ink creates the border and narrative typography, indigo indicates active functional geometry, ochre supports selected/highlighted feedback. Color is not sufficient by itself: relay route text, capacity values, masked count, timeline positions, status/validation stamps and policy reasons remain textual. A visual surface must tell the same story as the source model.

Each chapter has a physical object that receives the gesture, a scene where feedback is visible and an actual state readout that does not depend on illustration. The character scene is expressive context, not a second competing source of truth. Respect existing native keyboard targets and their labels, input bounds, reversible choices and visible failure paths.

## Existing scene contracts

| Chapter | Physical metaphor | Actual state source |
|---|---|---|
| Courier Cut | Folding relay gates and directional ink path; clear/detour/blocked courier | Weighted graph/path and model latency |
| Cartridge Press | Insert/release twenty illustrated cartridge cells | Actual sum of bounded service allocations |
| Ink Veil | Ink roller and manuscript strips | Merged selected text redaction regions |
| Rewind Folio | Rotating reel and active film frame | Reconstructed event state at current elapsed replay time |
| Seal Proof | Two printed hash slips and match/differ seal | Web Crypto digest and optional reference equality |
| Keycard Gate | Sliding role keys and effective decision stamps | Role grant union, explicit override and default deny |
| Dispatch Chute | Waiting tickets and travelling envelope | Sequential local job timing, queue/history and pause |
| Contract Stamp | Four proof marks and typesetter caption | Actual syntax and contract rule results |

## State and motion

Logical state changes immediately at the proper input boundary; visual animation must not fabricate or delay truth. Reversal should preserve the correct model state, not simply run animation backward. For example a blocked route has no path pulse, paused worker has no fabricated progress and invalid JSON cannot export a valid payload. A reset restores the component's documented sample values. Preserve narrow viewport layout and focus targets.

The existing Packet Route has an optional locally synthesized effect controlled by a user gesture; it remains untouched, but this maintenance does not add, generate or play audio. No state is communicated by audio alone. Proposed code-only packages exclude artwork and media. Read [motion](docs/motion.md), [accessibility](docs/accessibility.md), and [testing](docs/testing.md).

For actual source paths and archive boundaries use [architecture](docs/architecture.md), [integration](docs/integration.md) and [release planning](docs/release-planning.md).
