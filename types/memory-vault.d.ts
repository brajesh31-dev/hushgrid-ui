/** Type-only contracts for the existing IIFE control. No JavaScript exports.
 * Listen on the control element or a light-DOM ancestor before the deferred script runs.
 * Each event detail is a fresh state snapshot; changing it does not change the control.
 */
/** Capacity is the fictional fixed 20-unit rack. Values are integer unit counts. */
export interface AllocationChangeDetail {
  capacity: 20;
  used: number;
  free: number;
  allocation: { capture: number; analysis: number; cache: number };
}
export type AllocationChangeEvent = CustomEvent<AllocationChangeDetail>;
declare global {
  interface DocumentEventMap { 'hushgrid-allocation-change': AllocationChangeEvent; }
  interface HTMLElementEventMap { 'hushgrid-allocation-change': AllocationChangeEvent; }
}
