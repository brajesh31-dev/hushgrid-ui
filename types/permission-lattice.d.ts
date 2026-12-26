/** Type-only contracts for the existing IIFE control. No JavaScript exports.
 * Listen on the control element or a light-DOM ancestor before the deferred script runs.
 * Each event detail is a fresh state snapshot; changing it does not change the control.
 */
export type PolicyRole = 'Viewer' | 'Operator' | 'Auditor';
export type Capability = 'read' | 'dispatch' | 'retry' | 'inspect' | 'export';
export type PolicyOverride = 'inherit' | 'allow' | 'deny';
export interface PolicyDecision { allowed: boolean; reason: string; }
/** Fictional policy preview, not authorization or real access control. */
export interface PolicyChangeDetail {
  roles: PolicyRole[];
  overrides: Record<Capability, PolicyOverride>;
  decisions: Record<Capability, PolicyDecision>;
}
export type PolicyChangeEvent = CustomEvent<PolicyChangeDetail>;
declare global {
  interface DocumentEventMap { 'hushgrid-policy-change': PolicyChangeEvent; }
  interface HTMLElementEventMap { 'hushgrid-policy-change': PolicyChangeEvent; }
}
