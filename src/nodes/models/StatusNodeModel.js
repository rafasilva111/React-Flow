/**
 * @fileoverview Status Node Model
 * 
 * Specialized node model for representing status and state information in workflows.
 * Extends the base NodeModel to provide status-specific functionality and methods.
 * 
 * Use Cases:
 * - Tracking current state of processes
 * - Representing system status
 * - Workflow state management
 * - Progress indicators
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import { NodeModel } from './NodeModel';

/**
 * Status Node Model - Represents workflow status and process states.
 * 
 * This specialized node model is used for tracking the current status of tasks,
 * processes, or system states within a workflow. It provides status-specific
 * methods and properties for managing state transitions and completion checking.
 * 
 * @class StatusNodeModel
 * @extends NodeModel
 * 
 * @example
 * // Create a status node for a processing task
 * const processingStatus = new StatusNodeModel({
 *   type: 'status',
 *   label: 'Data Processing',
 *   description: 'Processing user uploaded data'
 * });
 * 
 * // Check if the status indicates completion
 * if (processingStatus.isComplete()) {
 *   console.log('Processing is finished!');
 * }
 */
export class StatusNodeModel extends NodeModel {
  /**
   * Creates a new StatusNodeModel instance.
   * 
   * @param {Object} config - Configuration object for the status node
   * @param {string} config.type - Node type (should be 'status')
   * @param {string} [config.label='Status'] - Display label for the node
   * @param {string} [config.description=''] - Current status description
   */
  constructor({id, label = 'Status', description = 'Set a description in properties' }) {   
    super({
      id,
      type: 'status',
      label,
      description
    });
  }

  /**
   * Checks if the current status indicates completion.
   * 
   * This method provides a convenient way to determine if the status
   * represents a completed state, which is useful for workflow logic
   * and conditional processing.
   * 
   * @returns {boolean} True if the status is 'done', false otherwise
   * 
   * @example
   * const statusNode = new StatusNodeModel({ type: 'status' });
   * statusNode.data.status = 'done';
   * console.log(statusNode.isComplete()); // true
   */
  isComplete() {
    return this.data.status === 'done';
  }
}
