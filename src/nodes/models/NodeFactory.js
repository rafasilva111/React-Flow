/**
 * @fileoverview Node Factory - Factory Pattern Implementation
 * 
 * Implements the Factory Design Pattern for creating different types of node models.
 * This factory centralizes node creation logic and provides a consistent interface
 * for instantiating the appropriate node model class based on the node type.
 * 
 * Benefits:
 * - Centralized node creation logic
 * - Type-safe node instantiation
 * - Easy to extend with new node types
 * - Consistent error handling
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

// Import all node model classes
import { StatusNodeModel } from './StatusNodeModel';
import { HypothesisNodeModel } from './HypothesisNodeModel';
import { ActionNodeModel } from './ActionNodeModel';
import { TestingSwitchNodeModel } from './TestingSwitchNodeModel';

/**
 * Factory function to create node model instances based on node type.
 * 
 * This function implements the Factory Pattern to instantiate the appropriate
 * node model class based on the provided node type. It ensures type safety
 * and provides consistent error handling for unknown node types.
 * 
 * @param {Object} payload - Node configuration object
 * @param {string} payload.type - Node type identifier (must match NodeType enum)
 * @param {string} [payload.id] - Optional custom node ID
 * @param {string} [payload.label] - Display label for the node
 * @param {string} [payload.description] - Node description
 * @param {...*} [payload.otherProps] - Additional type-specific properties
 * 
 * @returns {NodeModel} Instance of the appropriate node model class
 * 
 * @throws {Error} Throws an error if the node type is unknown or unsupported
 * 
 * @example
 * // Create a status node
 * const statusNode = createNodeModel({
 *   type: 'status',
 *   label: 'Processing Data',
 *   description: 'Currently processing user data'
 * });
 * 
 * // Create a hypothesis node
 * const hypothesisNode = createNodeModel({
 *   type: 'hypothesis',
 *   label: 'User Behavior Theory',
 *   confidence: 0.8
 * });
 * 
 * // This would throw an error
 * try {
 *   const invalidNode = createNodeModel({ type: 'invalid-type' });
 * } catch (error) {
 *   console.error(error.message); // "Unknown node type: invalid-type"
 * }
 */
export function createNodeModel(payload) {
  switch (payload.type) {
    case 'status':
      return new StatusNodeModel(payload);
      
    case 'hypothesis':
      return new HypothesisNodeModel(payload);
      
    case 'action':
      return new ActionNodeModel(payload);
      
    case 'testing_switch':
      return new TestingSwitchNodeModel(payload);
      
    default:
      throw new Error(`Unknown node type: ${payload.type}. Supported types: status, hypothesis, action, testing_switch`);
  }
}
