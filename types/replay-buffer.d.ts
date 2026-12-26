/** Type-only contracts for the existing IIFE control. No JavaScript exports.
 * Listen on the control element or a light-DOM ancestor before the deferred script runs.
 * Each event detail is a fresh state snapshot; changing it does not change the control.
 */
/** Reconstructed state at a whole-second seek position in the fictional recording. */
export interface ReplayChangeDetail {
  time: number;
  duration: 24;
  queued: number;
  processed: number;
  online: boolean;
  playing: boolean;
}
export type ReplayChangeEvent = CustomEvent<ReplayChangeDetail>;
declare global {
  interface DocumentEventMap { 'hushgrid-replay-change': ReplayChangeEvent; }
  interface HTMLElementEventMap { 'hushgrid-replay-change': ReplayChangeEvent; }
}
