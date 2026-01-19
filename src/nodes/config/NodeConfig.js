/**
 * @fileoverview Node Style Configuration (Primary Styling Config)
 * 
 * Defines visual styling, colors, and display properties for all node types
 * in the React Flow application. This configuration provides a centralized
 * location for managing node appearance and ensures consistent theming.
 * 
 * Features:
 * - Color schemes for each node type
 * - Badge text and icons
 * - Descriptive text for tooltips/help
 * - Centralized theme management
 * - Material Design color palette
 * 
 * @author React Flow Project
 * @created 2026-01-18
 * @version 1.0.0
 */

import { NodeType } from './NodeType';

/**
 * Node style configuration mapping each node type to its visual properties.
 * 
 * Each configuration object contains:
 * @property {string} label - Human-readable display name
 * @property {string} description - Detailed description for tooltips/help
 * @property {string} color - Primary hex color for the node type (Material Design colors)
 * @property {string} badgeText - Single character for the node badge
 * 
 * @type {Object<string, {label: string, description: string, color: string, badgeText: string}>}
 * 
 * @example
 * import { NODE_STYLE_CONFIG } from './NodeConfig';
 * import { NodeType } from './NodeType';
 * 
 * // Get style for a specific node type
 * const statusStyle = NODE_STYLE_CONFIG[NodeType.STATUS];
 * console.log(statusStyle.color); // '#4CAF50'
 * 
 * // Use in component styling
 * const nodeColor = NODE_STYLE_CONFIG[nodeData.type]?.color || '#ccc';
 * 
 * // Iterate over all styles for palette generation
 * Object.entries(NODE_STYLE_CONFIG).forEach(([type, config]) => {
 *   console.log(`${config.label}: ${config.color}`);
 * });
 */
export const NODE_STYLE_CONFIG = {
  /**
   * Status node styling - Green theme for active/positive states
   * @type {Object}
   */
  [NodeType.STATUS]: {
    label: 'Status',
    description: 'Represents the current status of a process or task.',
    color: '#4CAF50', // Material Design Green
    badgeText: 'S',
    polyRelations: false
  },
  
  /**
   * Hypothesis node styling - Amber/Yellow theme for ideas and theories
   * @type {Object}
   */
  [NodeType.HYPOTHESIS]: {
    label: 'Hypothesis',
    description: 'Represents a hypothesis or assumption to be tested.',
    color: '#FFC107', // Material Design Amber
    badgeText: 'H',
    polyRelations: false
  },
  
  /**
   * Action node styling - Blue theme for actionable items
   * @type {Object}
   */
  [NodeType.ACTION]: {
    label: 'Action',
    description: 'Represents an action to be performed based on hypotheses.',
    color: '#2196F3', // Material Design Blue
    badgeText: 'A',
    polyRelations: false
  },
  
  /**
   * Testing Switch node styling - Purple theme for decision points
   * @type {Object}
   */
  [NodeType.TESTING_SWITCH]: {
    label: 'Testing Switch',
    description: 'Represents a switch to toggle between testing flows.',
    color: '#9C27B0', // Material Design Purple
    badgeText: 'T',
    polyRelations: true
  }
};