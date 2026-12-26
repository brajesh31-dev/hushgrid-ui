/** Type-only contracts for the existing IIFE control. No JavaScript exports.
 * Listen on the control element or a light-DOM ancestor before the deferred script runs.
 * Each event detail is a fresh state snapshot; changing it does not change the control.
 */
export type RelayId = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
/** Fictional graph route snapshot; no actual network measurements. */
export interface RouteChangeDetail {
  origin: RelayId;
  destination: RelayId;
  blocked: RelayId[];
  path: RelayId[];
  /** Model milliseconds; null when no route exists. */
  latency: number | null;
}
export type RouteChangeEvent = CustomEvent<RouteChangeDetail>;
declare global {
  interface DocumentEventMap { 'hushgrid-route-change': RouteChangeEvent; }
  interface HTMLElementEventMap { 'hushgrid-route-change': RouteChangeEvent; }
}
