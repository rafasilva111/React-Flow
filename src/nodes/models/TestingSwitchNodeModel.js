/**
 * @fileoverview Testing Switch Node Model
 * 
 * Specialized node model for representing decision points and conditional switches
 * in testing workflows. Extends the base NodeModel to provide switching logic
 * and conditional flow management.
 * 
 * Use Cases:
 * - A/B testing decision points
 * - Conditional workflow branching
 * - Feature flag management
 * - Testing environment switches
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import { NodeModel } from './NodeModel';
import { NODE_STYLE_CONFIG } from '../config/NodeConfig';

/**
 * Testing Switch Node Model - Represents conditional switches and decision points.
 * 
 * This specialized node model is designed for representing decision points,
 * switches, or conditional logic within testing and workflow scenarios.
 * It provides the ability to toggle between different states or branches.
 * 
 * @class TestingSwitchNodeModel
 * @extends NodeModel
 * 
 * @example
 * // Create a testing switch for A/B testing
 * const abTestSwitch = new TestingSwitchNodeModel({
 *   type: 'testing_switch',
 *   label: 'A/B Test Switch',
 *   description: 'active'
 * });
 * 
 * // Check if the switch indicates completion
 * if (abTestSwitch.isComplete()) {
 *   console.log('Testing switch is in completed state!');
 * }
 */
export class TestingSwitchNodeModel extends NodeModel {
  /**
   * Creates a new TestingSwitchNodeModel instance.
   * 
   * @param {Object} config - Configuration object for the testing switch node
   * @param {string} config.type - Node type (should be 'testing_switch')
   * @param {string} [config.label='Testing Switch'] - Display label for the switch
   * @param {string} [config.description='idle'] - Current switch state description
   */
  constructor({id, label = 'Testing Switch', description = ''}) {
    const polyRelations = NODE_STYLE_CONFIG['testing_switch'].polyRelations = true;
    
    /**
     * Super call to initialize base NodeModel properties.
     *  
     * @type {Object} Base NodeModel properties
     * @description Initializes id, type, label, description, and polyRelations
     */
    super({
      id,
      type: 'testing_switch',
      label,
      description,
      polyRelations
    });

    /**
     *  Specialized data structure.
     * 
     * @type {Object} Extended data structure for testing switch nodes
     * @description Includes relations and execution order for conditional flows
     */
    this.data = {
      ...this.data,
      relations: [], // Array of related test IDs or names
      order: 0,      // Execution order index
    };
  }
}
