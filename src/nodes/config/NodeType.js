/**
 * @fileoverview Node Type Enumeration
 * 
 * Defines all available node types in the React Flow application. This enumeration
 * serves as the single source of truth for node type identifiers and ensures
 * type safety throughout the application.
 * 
 * Usage:
 * - Node creation and factory methods
 * - Type checking and validation
 * - Configuration mapping
 * - Component rendering decisions
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

/**
 * Node type enumeration defining all available node types in the application.
 * 
 * Each node type represents a different kind of workflow element:
 * - STATUS: Represents current state or status of a process
 * - HYPOTHESIS: Represents assumptions or theories to be tested
 * - ACTION: Represents actions to be taken or executed
 * - TESTING_SWITCH: Represents decision points for testing flows
 * 
 * @readonly
 * @enum {string}
 * @example
 * import { NodeType } from './NodeType';
 * 
 * // Create a status node
 * const statusType = NodeType.STATUS; // 'status'
 * 
 * // Use in switch statements
 * switch (nodeType) {
 *   case NodeType.STATUS:
 *     // Handle status node
 *     break;
 *   case NodeType.HYPOTHESIS:
 *     // Handle hypothesis node
 *     break;
 * }
 */
export const NodeType = Object.freeze({
  /** Status/state tracking node type */
  STATUS: 'status',
  /** Hypothesis or assumption node type */
  HYPOTHESIS: 'hypothesis', 
  /** Action or task execution node type */
  ACTION: 'action',
  /** Testing flow decision switch node type */
  TESTING_SWITCH: 'testing_switch'
});