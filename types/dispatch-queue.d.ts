/** Type-only contracts for the existing IIFE control. No JavaScript exports.
 * Listen on the control element or a light-DOM ancestor before the deferred script runs.
 * Each event detail is a fresh state snapshot; changing it does not change the control.
 */
export interface QueueJob { id: number; name: string; }
export interface QueueOutcome extends QueueJob { state: 'Cancelled' | 'Completed'; }
/** Local model snapshots; progress animation frames do not themselves emit this event. */
export interface QueueChangeDetail {
  waiting: QueueJob[];
  current: QueueJob | null;
  history: QueueOutcome[];
  running: boolean;
  paused: boolean;
}
export type QueueChangeEvent = CustomEvent<QueueChangeDetail>;
declare global {
  interface DocumentEventMap { 'hushgrid-queue-change': QueueChangeEvent; }
  interface HTMLElementEventMap { 'hushgrid-queue-change': QueueChangeEvent; }
}
