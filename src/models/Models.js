/**
 * @fileoverview Node Model Classes and Base Infrastructure
 * 
 * This file contains the base NodeModel class and specialized node model implementations.
 * It provides a comprehensive object-oriented approach to managing different types of nodes
 * in the React Flow application.
 * 
 * Architecture:
 * - Base NodeModel class for common functionality
 * - Specialized subclasses for different node types
 * - Consistent serialization and data management
 * - Extensible design for future node types
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

/**
 * Base class for all node models.
 *
 * Responsibilities:
 * - Generate and maintain a stable node identity
 * - Normalize core node data structure
 * - Provide shared construction and serialization logic
 *
 * Extension points:
 * - Subclasses may extend `data` but should not replace it
 * - `type` should be treated as immutable after construction
 * 
 * @class NodeModel
 * @example
 * // Typically used through subclasses, not directly
 * const node = new StatusNodeModel({
 *   id: 'status-1',
 *   label: 'Current Status',
 *   status: 'active'
 * });
 */
export class NodeModel {
  /**
   * Creates a new NodeModel instance.
   * 
   * @param {Object} config - Configuration object
   * @param {string} [config.id] - Optional custom ID, auto-generated if not provided
   * @param {string} config.type - Node type identifier
   * @param {string} [config.label="New Node"] - Display label
   * @param {string} config.description - Node description
   */
  constructor({ id, type, label = "New Node", description }) {
    /** @type {string} Unique node identifier */
    this.id = id || `${type}-${Date.now()}`;
    
    /** @type {string} Immutable node type */
    this.type = type;

    /** @type {Object} Core node data structure */
    this.data = {
      type,
      label,
      description,
      /** @type {string} ISO timestamp of creation */
      createdAt: new Date().toISOString()
    };

    /** @type {Object} Node position in flow coordinate system */
    this.position = { x: 0, y: 0 };
  }

  /**
   * Serializes the node model to JSON for storage or transmission.
   * Hook for subclasses to extend serialization behavior.
   * 
   * @returns {Object} Serialized node data
   */
  toJSON() {
    return {
      id: this.id,
      type: this.type,
      data: this.data,
      position: this.position
    };
  }
}

/**
 * @section Specialized Node Model Classes
 * 
 * The following classes extend NodeModel to provide specific functionality
 * for different types of nodes in the flow diagram.
 */

/**
 * Status Node Model - Represents workflow status and state information.
 * 
 * Used for tracking the current state of processes, tasks, or system status.
 * Provides status-specific methods for checking completion state.
 * 
 * @class StatusNodeModel
 * @extends NodeModel
 * @example
 * const statusNode = new StatusNodeModel({
 *   label: 'Data Processing',
 *   status: 'in-progress'
 * });
 * 
 * if (statusNode.isComplete()) {
 *   console.log('Task completed!');
 * }
 */
 * 
 */
 

/**
 * Base class for all node models.
 *
 * Responsibilities:
 * - Generate and maintain a stable node identity
 * - Normalize core node data structure
 * - Provide shared construction and serialization logic
 *
 * Extension points:
 * - Subclasses may extend `data` but should not replace it
 * - `type` should be treated as immutable after construction
 */
export class StatusNodeModel extends NodeModel {
  /**
   * Creates a new StatusNodeModel instance.
   * 
   * @param {Object} config - Configuration object
   * @param {string} [config.id] - Optional custom ID
   * @param {string} [config.label='Status'] - Display label for the status node
   * @param {string} [config.status='idle'] - Current status state
   */
  constructor({ id, label = 'Status', status = 'idle' }) {
    super({
      id,
      type: 'status',
      label
    });

    /** @type {string} Current status state */
    this.data.status = status;
  }

  /**
   * Checks if the status indicates completion.
   * 
   * @returns {boolean} True if status is 'done', false otherwise
   */
  isComplete() {
    return this.data.status === 'done';
  }
}
