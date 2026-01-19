/**
 * @fileoverview Node Fields Configuration
 * 
 * Defines the dynamic form fields and property editors for each node type in the React Flow application.
 * This configuration drives the NodePropertiesPanelComponent to display type-appropriate fields
 * and controls for editing node properties.
 * 
 * Architecture:
 * - Type-specific field definitions
 * - Support for various input types (text, select, number, etc.)
 * - Extensible structure for adding new field types
 * - Integration with NodePropertiesPanelComponent
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import { NodeType } from './NodeType';

/**
 * Node fields configuration mapping each node type to its editable properties.
 * 
 * Each node type defines an array of field objects that specify:
 * @property {string} key - The property key in the node data object
 * @property {string} label - Human-readable label for the field
 * @property {string} type - Input type ('text', 'select', 'number', 'textarea')
 * @property {Array} [options] - For 'select' type, array of selectable options
 * @property {string} [placeholder] - Optional placeholder text for inputs
 * @property {boolean} [required] - Whether the field is required
 * 
 * @type {Object<string, Array<{key: string, label: string, type: string, options?: Array, placeholder?: string, required?: boolean}>>}
 * 
 * @example
 * import { NODE_FIELDS_CONFIGS } from './NodeFieldsConfig';
 * import { NodeType } from './NodeType';
 * 
 * // Get fields for a specific node type
 * const statusFields = NODE_FIELDS_CONFIGS[NodeType.STATUS];
 * console.log(statusFields); // [{ key: 'assignee', label: 'Assignee', type: 'text' }]
 * 
 * // Use in dynamic form rendering
 * const renderFields = (nodeType) => {
 *   const fields = NODE_FIELDS_CONFIGS[nodeType] || [];
 *   return fields.map(field => renderField(field));
 * };
 */
export const NODE_FIELDS_CONFIGS = {
    /**
     * Status Node Fields - Properties for status/state tracking nodes
     * @type {Array<Object>}
     */
    [NodeType.STATUS]: [
        { key: 'description', label: 'Description', type: 'text' },
    ],

    /**
     * Hypothesis Node Fields - Properties for hypothesis/assumption nodes
     * @type {Array<Object>}
     */
    [NodeType.HYPOTHESIS]: [
        { key: 'description', label: 'Description', type: 'text' },
        { key: 'priority', label: 'Priority', type: 'number' },
    ],

    /**
     * Action Node Fields - Properties for action/task nodes
     * @type {Array<Object>}
     */
    [NodeType.ACTION]: [
        { key: 'description', label: 'Description', type: 'text' },
    ],

    [NodeType.TESTING_SWITCH]: [
        { key: 'description', label: 'Description', type: 'text' },
        { key: 'relations', label: 'Manage Relations', type: 'list' },
    ],

    /**
     * Testing Switch Node Fields - Properties for decision/switch nodes
     * Currently uses default fields (label only)
     * @type {Array<Object>}
     */
    // [NodeType.TESTING_SWITCH]: [
    //   { key: 'condition', label: 'Switch Condition', type: 'text' },
    //   { key: 'state', label: 'Current State', type: 'select', options: ['Active', 'Inactive', 'Testing'] }
    // ],
};