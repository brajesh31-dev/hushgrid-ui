/** Type-only contracts for the existing IIFE control. No JavaScript exports.
 * Listen on the control element or a light-DOM ancestor before the deferred script runs.
 * Each event detail is a fresh state snapshot; changing it does not change the control.
 */
export type ValidationKey = 'id' | 'priority' | 'enabled' | 'tags';
export interface ValidationCheck { key: ValidationKey; passed: boolean; }
/** Syntax and four fixed object-contract checks, not full JSON Schema validation. */
export interface ValidationChangeDetail {
  valid: boolean;
  syntax: boolean;
  checks: ValidationCheck[];
}
export type ValidationChangeEvent = CustomEvent<ValidationChangeDetail>;
declare global {
  interface DocumentEventMap { 'hushgrid-validation-change': ValidationChangeEvent; }
  interface HTMLElementEventMap { 'hushgrid-validation-change': ValidationChangeEvent; }
}
