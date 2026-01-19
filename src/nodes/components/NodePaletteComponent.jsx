/**
 * @fileoverview Node Palette Component - Draggable Node Templates
 * 
 * React component for rendering draggable node templates in the node palette sidebar.
 * This component provides a visual preview of available node types that users can
 * drag onto the canvas to create new nodes.
 * 
 * Features:
 * - Draggable interface for node creation
 * - Visual styling consistent with actual nodes
 * - Selection state feedback
 * - Type-specific badge and color coding
 * - Responsive hover and interaction states
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import { NODE_STYLE_CONFIG } from '../config/NodeConfig';

/**
 * NodePaletteComponent - Draggable node template for the palette sidebar.
 * 
 * This component renders a draggable preview of a node type that users can drag
 * from the palette onto the canvas to create new nodes. It maintains visual
 * consistency with the actual node components while providing drag-and-drop functionality.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} props.type - Node type identifier for configuration lookup
 * @param {string} props.label - Display label for the node template
 * @param {string} props.description - Descriptive text explaining the node's purpose
 * @param {string} props.color - Primary color for the node type
 * @param {Function} props.onDragStart - Callback function when drag operation begins
 * @param {boolean} props.isSelected - Whether this palette item is currently selected
 * 
 * @returns {JSX.Element} Rendered draggable node template
 * 
 * @example
 * <NodePaletteComponent
 *   type="status"
 *   label="Status Node"
 *   description="Represents current state"
 *   color="#4CAF50"
 *   onDragStart={(e, type) => console.log('Dragging:', type)}
 *   isSelected={false}
 * />
 */
const NodePaletteComponent = ({ type, label, description, color, onDragStart, isSelected }) => {
  // Get configuration for badge text and additional styling
  const config = NODE_STYLE_CONFIG[type];

  /**
   * Main palette item styling with drag interaction feedback.
   * Provides consistent appearance with actual nodes while indicating drag capability.
   */
  const itemStyle = {
    borderRadius: 12, // Consistent with NodeComponent styling
    padding: '10px', // Internal spacing for content
    background: 'white', // Clean background
    marginBottom: 16, // Vertical spacing between palette items
    position: 'relative', // For absolute positioning of badge
    textAlign: 'left', // Left-aligned text for consistency
    cursor: 'grab', // Indicates draggable interface
    border: '1px solid #f0f0f0', // Subtle border for definition
    // Dynamic shadow with selection feedback and type-specific accent
    boxShadow: isSelected 
      ? `0 10px 15px -3px rgba(0, 0, 0, 0.1), inset 0 -12px 12px -10px ${color}aa` 
      : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.2s ease', // Smooth hover and selection transitions
  };

  /**
   * Badge styling for type indicator positioned in top-right corner.
   * Matches the styling used in actual node components for consistency.
   */
  const badgeStyle = {
    width: 22, // Consistent badge size
    height: 22,
    backgroundColor: color, // Type-specific color
    borderRadius: '50%', // Circular badge
    position: 'absolute',
    top: 12, // Positioned from top edge
    right: 12, // Positioned from right edge
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 12, // Readable text size
    fontWeight: 'bold',
    color: 'white', // High contrast text
    marginLeft: 8, // Additional spacing (legacy)
    boxShadow: '0 1px 3px rgba(0,0,0,0.2)' // Depth shadow for badge
  };



  return (
    <div
      draggable // Enable HTML5 drag-and-drop
      onDragStart={(e) => onDragStart(e, type)} // Trigger drag start callback
      style={itemStyle}
    >
      {/* Node Title - Primary identifier */}
      <div style={{ 
        fontSize: 15, // Slightly larger than NodeComponent for prominence
        fontWeight: 800, // Bold weight for clear hierarchy
        color: '#333', // High contrast black
        marginBottom: 8, // Spacing below title
        letterSpacing: '-0.5px', // Modern tight letter spacing
        paddingRight: 35 // Space reserved for badge
      }}>
        {label}
      </div>

      {/* Type Badge - Visual type indicator */}
      <div style={badgeStyle}>
        {config?.badgeText}
      </div>

      {/* Node Description - Explanatory text */}
      <div style={{ 
        fontSize: 13, // Smaller supporting text
        lineHeight: '1.4', // Improved readability
        color: '#777', // Subtle gray for hierarchy
        fontStyle: 'italic', // Distinguishes from title
        maxWidth: '90%' // Prevents overlap with badge
      }}>
        {description}
      </div>
    </div>
  );
};

/**
 * Export the NodePaletteComponent for use in the main application.
 * Note: This component is not memoized as palette items are relatively static.
 */
export default NodePaletteComponent;