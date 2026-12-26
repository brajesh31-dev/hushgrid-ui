/** Type-only contracts for the existing IIFE control. No JavaScript exports.
 * Listen on the control element or a light-DOM ancestor before the deferred script runs.
 * Each event detail is a fresh state snapshot; changing it does not change the control.
 */
/** Emitted after completed digest computation, or reference edits while a digest exists. */
export interface ChecksumChangeDetail {
  /** Lowercase 64-character SHA-256 hex digest. */
  digest: string;
  /** Number of input bytes, not character count. */
  bytes: number;
  /** Matching valid reference, nonmatching valid reference, or absent/invalid reference. */
  comparison: boolean | null;
}
export type ChecksumChangeEvent = CustomEvent<ChecksumChangeDetail>;
declare global {
  interface DocumentEventMap { 'hushgrid-checksum-change': ChecksumChangeEvent; }
  interface HTMLElementEventMap { 'hushgrid-checksum-change': ChecksumChangeEvent; }
}
