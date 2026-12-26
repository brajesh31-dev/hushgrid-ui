/** Type-only contracts for the existing IIFE control. No JavaScript exports.
 * Listen on the control element or a light-DOM ancestor before the deferred script runs.
 * Each event detail is a fresh state snapshot; changing it does not change the control.
 */
/** Redacted preview snapshot, emitted on changes and initialization. */
export interface MaskChangeDetail {
  /** Plain-text result using [REDACTED] replacements. */
  redacted: string;
  /** Count of merged overlapping redaction regions. */
  count: number;
}
export type MaskChangeEvent = CustomEvent<MaskChangeDetail>;
declare global {
  interface DocumentEventMap { 'hushgrid-mask-change': MaskChangeEvent; }
  interface HTMLElementEventMap { 'hushgrid-mask-change': MaskChangeEvent; }
}
