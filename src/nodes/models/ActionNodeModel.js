/**
 * @fileoverview Action Node Model
 * 
 * Specialized node model for representing actionable tasks, operations, and processes
 * in workflow diagrams. Extends the base NodeModel to include confidence tracking
 * and action-specific functionality.
 * 
 * Use Cases:
 * - Task management workflows
 * - Action items in project planning
 * - Process automation steps
 * - Implementation tasks based on hypotheses
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import { NodeModel } from './NodeModel';

/**
 * Action Node Model - Represents actionable tasks and operations with confidence levels.
 * 
 * This specialized node model is designed for representing actions, tasks, or
 * operations that need to be performed within workflows. It includes confidence
 * tracking to indicate the certainty or priority of the action.
 * 
 * @class ActionNodeModel
 * @extends NodeModel
 * 
 * @example
 * // Create an action node for feature implementation
 * const implementAction = new ActionNodeModel({
 *   label: 'Implement user authentication',
 *   confidence: 0.9
 * });
 * 
 * // Check if it's a high confidence action
 * if (implementAction.isHighConfidence()) {
 *   console.log('This action should be prioritized!');
 * }
 */
export class ActionNodeModel extends NodeModel {
  /**
   * Creates a new ActionNodeModel instance.
   * 
   * @param {Object} config - Configuration object for the action node
   * @param {string} [config.id] - Optional custom node ID
   * @param {string} [config.label='Action'] - Display label for the action
   * @param {number} [config.confidence=0.5] - Confidence/priority level (0.0 to 1.0)
   */
  constructor({ id, label = 'Status', description = 'Set a description in properties' }) {
    super({
      id,
      type: 'action',
      label,
      description
    });

    /** 
     * @type {number} Confidence/priority level for the action (0.0 to 1.0)
     * @description Represents the certainty, priority, or importance of the action
     */
    //this.data.confidence = confidence;
  }

  /**
   * Determines if the action has high confidence/priority.
   * 
   * This method provides a convenient way to categorize actions based on
   * their confidence levels. High confidence actions (> 0.8) might be
   * prioritized in execution or resource allocation.
   * 
   * @returns {boolean} True if confidence is greater than 0.8, false otherwise
   * 
   * @example
   * const action = new ActionNodeModel({ 
   *   label: 'Fix critical security bug',
   *   confidence: 0.95 
   * });
   * console.log(action.isHighConfidence()); // true
   */
  //isHighConfidence() {
  //  return this.data.confidence > 0.8;
  //}
}
