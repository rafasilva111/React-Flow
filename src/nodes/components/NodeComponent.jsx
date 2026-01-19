/**
 * @fileoverview Node Component - Generic Node Renderer
 * 
 * Universal React component for rendering all types of nodes in the React Flow diagram.
 * This component dynamically styles itself based on the node type and provides
 * a consistent visual interface for all node types.
 * 
 * Features:
 * - Dynamic styling based on node type configuration
 * - Visual selection feedback
 * - Badge display with type indicators
 * - Connection handles for node linking
 * - Responsive design with shadows and transitions
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { NODE_STYLE_CONFIG } from '../config/NodeConfig';

/**
 * NodeComponent - Universal renderer for all node types in the flow diagram.
 * 
 * This component serves as the visual representation for all node types,
 * dynamically applying styles and configurations based on the node's type.
 * It provides a consistent interface while allowing for type-specific customization.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.data - Node data object containing type, label, and description
 * @param {string} props.data.type - Node type identifier for style lookup
 * @param {string} props.data.label - Display label for the node
 * @param {string} props.data.description - Descriptive text for the node
 * @param {boolean} props.selected - Whether the node is currently selected
 * 
 * @returns {JSX.Element} Rendered node component with styling and handles
 * 
 * @example
 * // Used internally by React Flow, typically not called directly
 * <NodeComponent 
 *   data={{
 *     type: 'status',
 *     label: 'Processing',
 *     description: 'Currently processing data'
 *   }}
 *   selected={false}
 * />
 */
function NodeComponent({ data, selected }) {
  // Get style configuration for this node type
  const config = NODE_STYLE_CONFIG[data.type];
  const color = config?.color || '#ccc';

  /**
   * Main node container styling with dynamic selection feedback.
   * Provides rounded corners, padding, shadows, and smooth transitions.
   */
  const nodeStyle = {
    borderRadius: 12, // Rounded corners for modern appearance
    padding: '14px', // Internal spacing for content
    background: 'white', // Clean white background
    marginBottom: 16, // Spacing between nodes
    minWidth: 180, // Minimum width for consistent sizing
    position: 'relative', // For absolute positioning of badge
    textAlign: 'left', // Left-aligned text to match palette
    // Dynamic shadow based on selection state
    boxShadow: selected 
      ? `0 10px 15px -3px rgba(0, 0, 0, 0.1), inset 0 -12px 12px -10px grey` 
      : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s ease-in-out', // Smooth state transitions
  };

  /**
   * Circular badge styling positioned in the top-right corner.
   * Uses the node type's color and displays the type indicator.
   */
  const badgeStyle = {
    width: 22, // Consistent badge size
    height: 22,
    backgroundColor: color, // Node type color
    borderRadius: '50%', // Perfect circle
    position: 'absolute',
    top: 12, // Positioned from top
    right: 12, // Positioned from right
    bottom: 12,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12, // Readable text size
    fontWeight: 'bold',
    color: 'white', // Contrast against colored background
    boxShadow: '0 1px 3px rgba(0,0,0,0.2)' // Subtle depth shadow
  };

  return (
    <div style={nodeStyle}>
      {/* Circular Type Badge - Top-right corner indicator */}
      <div style={badgeStyle}>
        {config?.badgeText || data.type.charAt(0).toUpperCase()}
      </div>

      {/* Node Title/Label - Primary identifier text */}
      <div style={{ 
        fontSize: 10, 
        fontWeight: 800, 
        color: '#333', 
        marginBottom: 4,
        letterSpacing: '-0.5px', // Tighter letter spacing for modern look
        paddingRight: 35 // Space for badge
      }}>
        {data.label}
      </div>

      {/* Node Description - Secondary descriptive text */}
      <div style={{ 
        fontSize: 11, 
        lineHeight: '1.4', // Improved readability
        color: '#777', // Subtle gray color
        fontStyle: 'italic', // Distinguishes from label
        maxWidth: '90%' // Prevents text from overlapping badge
      }}>
        {data.description}
      </div>

      {/* Connection Handles - Enable node linking */}
      {/* Left handle for incoming connections */}
      <Handle 
        type="target" 
        position={Position.Left} 
        style={{ background: color, width: 8, height: 8 }} 
      />
      {/* Right handle for outgoing connections */}
      <Handle 
        type="source" 
        position={Position.Right} 
        style={{ background: color, width: 8, height: 8 }} 
      />
    </div>
  );
}

/**
 * Export memoized component for performance optimization.
 * Prevents unnecessary re-renders when props haven't changed.
 */
export default memo(NodeComponent);