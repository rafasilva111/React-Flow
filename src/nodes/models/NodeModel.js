/**
 * @fileoverview Base NodeModel Class
 * 
 * Provides the foundational structure and behavior for all node types in the React Flow application.
 * This class serves as the base for all specialized node models and handles:
 * - Unique ID generation using nanoid
 * - Standard node data structure
 * - Position management
 * - Creation timestamps
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import { nanoid } from 'nanoid';

/**
 * Base class for all node models in the React Flow application.
 * 
 * This class provides the common structure and functionality that all node types share,
 * including ID generation, positioning, and basic data management.
 * 
 * @class NodeModel
 * @example
 * // Creating a basic node (typically done through subclasses)
 * const node = new NodeModel({
 *   type: 'status',
 *   label: 'Processing',
 *   description: 'Currently processing data'
 * });
 */
export class NodeModel {
  /**
   * Creates a new NodeModel instance.
   * 
   * @param {Object} config - Configuration object for the node
   * @param {string} config.type - The type of node (e.g., 'status', 'action', 'hypothesis')
   * @param {string} config.label - Display label for the node
   * @param {string} config.description - Detailed description of the node's purpose
   */
  constructor({ type, label, description, polyRelations = false }) {
    /** @type {string} Unique identifier generated using nanoid */
    this.id = nanoid();
    
    /** @type {string} Node type identifier */
    this.type = type;
    
    /** @type {Object} Position coordinates in the flow canvas */
    this.position = { x: 0, y: 0 };
    
    /** @type {Object} Node data object containing display and metadata */
    this.data = {
      label,
      type,
      description,
      /** @type {string} ISO timestamp of when the node was created */
      createdAt: new Date().toISOString(),

      /** @type {boolean} Indicates if the node supports multiple relations */
      polyRelations: polyRelations,

      /** @type {Array} List of relations associated with the node */
      relations: []
    };
  }

  /**
   * Updates the node's position on the canvas.
   * 
   * @param {number} x - X coordinate
   * @param {number} y - Y coordinate
   */
  addRelation(relationId, source, target) {
    this.relations.append({
      id: relationId,
      source: source,
      target: target
    });
  }

  removeRelation(relationId) {
    this.relations = this.relations.filter(rel => rel.id !== relationId);
  }

}
