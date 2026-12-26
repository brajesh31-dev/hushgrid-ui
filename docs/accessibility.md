# Accessibility acceptance

The Night Couriers scenes use native selects, sliders, checkboxes, text areas, dialogs/links where applicable and buttons. Illustration, motion and colors reinforce state, but cannot be the only indicator. This is review guidance grounded in existing source contracts, not accessibility certification or a new hosted result.

| Chapter | Actual accessible behavior to preserve |
|---|---|
| Packet Route | Endpoint selects, native relay toggle buttons with aria-pressed, reverse/restore, text route and model latency |
| Memory Vault | Labelled range controls and dynamic bounds, complete 20-cell budget represented in counts/letter codes, per-service release and defaults |
| Data Mask | Native source text, pattern checkboxes and exact phrase input, scrollable proof, redaction count and explicit download/reset |
| Replay Buffer | Native timeline range, event buttons, speed selector and playback controls; state/time text and current event |
| Checksum Lens | Text/file input mode, native controls, status/error and exact digest, clipboard refusal fallback |
| Permission Lattice | Native role checkboxes and override selects, allow/deny and reasons in text, reset and clear overrides |
| Dispatch Queue | Add form, move/cancel/requeue/worker actions, native progress and job status |
| Schema Forge | Native JSON editor, pass/fail/untested proof labels, format/download disabled when appropriate and restore sample |

## Review sequence

1. Start from standalone page at 930, 390 and 320 CSS px; verify no horizontal scroll, missing target, clipped status or hidden control, and then review the gallery frame height and navigation link.
2. Tab/Shift+Tab to each action, verify visible focus, clear labels, native activation, arrow/Home/End on applicable ranges and native selectors. Confirm disabled bounds prevent inappropriate changes.
3. Change real model state; compare visible text/status, native value and emitted detail. Reverse, reset or cancel, check state remains truthful.
4. Test normal/reduced motion. The actual graph, allocation, redacted output, time, policy decision or proof result must remain clear when decorative animation stops.
5. Review manual screen-reader names, role/state and status timing. Automated role assertions are necessary but do not certify assistive technology behavior. Ensure focus remains usable when controls are regenerated or reordered.

No sound is needed to review any action. The current silent test double is used for optional cue lifecycle checks; no audio is generated or played. Report source path/commit, browser, width, zoom, input type and motion preference, expected versus observed behavior and non-sensitive evidence. See [testing](testing.md) and [support](../SUPPORT.md).
