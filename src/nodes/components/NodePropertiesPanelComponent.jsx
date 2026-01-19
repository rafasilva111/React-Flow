/**
 * @fileoverview Node Properties Panel Component
 * 
 * Dedicated React component for rendering a dynamic properties editor panel for selected nodes.
 * This component provides a type-aware interface that adapts to different node types by displaying
 * relevant fields and controls based on the node's configuration.
 * 
 * Features:
 * - Dynamic field rendering based on node type
 * - Support for various input types (text, select, etc.)
 * - Real-time property updates
 * - Modern, clean UI design
 * - Type-safe property management
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import { NODE_FIELDS_CONFIGS } from '../config/NodeFieldsConfig';

/**
 * NodePropertiesPanelComponent - Dynamic properties editor for selected nodes.
 * 
 * This component renders a customizable properties panel that adapts to the selected
 * node's type. It displays relevant fields and controls based on the node type
 * configuration, allowing users to edit node-specific properties in real-time.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {Object} props.primarySelectedNode - The primary selected node object
 * @param {Object} props.primarySelectedNode.data - Node data containing type and properties
 * @param {Function} props.updateNodeData - Callback function to update node data
 * @param {Array} props.allNodes - All nodes in the flow for label resolution
 * 
 * @returns {JSX.Element} Rendered properties panel with dynamic fields
 * 
 * @example
 * <NodePropertiesPanelComponent
 *   primarySelectedNode={{
 *     data: { type: 'status', label: 'Processing', assignee: 'John Doe' }
 *   }}
 *   updateNodeData={(key, value) => console.log('Update:', key, value)}
 *   allNodes={flowNodes}
 * />
 */
export const NodePropertiesPanelComponent = ({ primarySelectedNode, updateNodeData, allNodes = [] }) => {
  // Extract node data and determine appropriate field configuration
  const nodeData = primarySelectedNode.data;
  const fields = NODE_FIELDS_CONFIGS[nodeData.type] || [{ key: 'label', label: 'Label', type: 'text' }];

  /**
   * Helper function to get target node label from relation ID
   * @param {string} relationId - The ID of the target node
   * @returns {string} The label of the target node or fallback text
   */
  const getTargetNodeLabel = (relation) => {
    if (!relation || !allNodes) return relation || 'Unknown';
    const targetNode = allNodes.find(node => node.id === relation.target);
    return targetNode?.data?.label || relationId;
  };

  /**
   * Main panel styling - Modern, clean design with subtle shadows
   */
  const panelStyle = {
    width: '320px', // Fixed width for consistency
    background: '#ffffff',
    borderLeft: '1px solid #e0e0e0', // Subtle border separator
    padding: '24px', // Generous padding for comfort
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '-4px 0 15px rgba(0,0,0,0.02)', // Soft left shadow
    height: '100%', // Full height utilization
  };

  /**
   * Input field styling with focus states and transitions
   */
  const inputStyle = {
    width: '90%',
    padding: '12px', // Comfortable padding
    marginTop: '8px',
    borderRadius: '8px', // Rounded corners for modern look
    border: '1px solid #444',
    backgroundColor: '#2a2a2a', // Dark background for dark theme
    color: '#e0e0e0', // Light text color for dark theme
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s, background-color 0.2s', // Smooth focus transition
    // Note: CSS-in-JS focus state would need special handling
    ':focus': { borderColor: '#64b5f6', backgroundColor: '#333' }
  };

  /**
   * Helper to reorder the relations array
   */
  const moveItem = (index, direction) => {
    const currentList = [...(nodeData.relations || [])];
    const newIndex = direction === 'up' ? index - 1 : index + 1;

    if (newIndex < 0 || newIndex >= currentList.length) return;

    // Swap elements
    [currentList[index], currentList[newIndex]] = [currentList[newIndex], currentList[index]];
    updateNodeData('relations', currentList);
  };

  return (
    <div style={panelStyle}>
      {/* Panel Header - Dynamic title based on selected node */}
      <header style={{ marginBottom: '24px' }}>
        <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#222' }}>
          {nodeData.label} Properties
        </h3>
      </header>

      {/* Dynamic Fields Section - Renders based on node type configuration */}
      <section>
        {fields.map((field) => (
          <div key={field.key} style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '11px', fontWeight: '700', color: '#555', textTransform: 'uppercase' }}>
              {field.label}
            </label>

            {field.type === 'list' ? (
                /* --- RELATIONS LIST MANAGER --- */
                <div style={{ marginTop: '8px' }}>
                {(nodeData.relations || []).map((rel,idx) => (
                  <div
                  key={idx}
                  style={{
                    ...listItemStyle,
                    cursor: 'grab'
                  }}
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', idx.toString());
                    e.dataTransfer.effectAllowed = 'move';
                    e.currentTarget.style.cursor = 'grabbing';
                  }}
                  onDragEnd={(e) => {
                    e.currentTarget.style.cursor = 'grab';
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const draggedIndex = parseInt(e.dataTransfer.getData('text/plain'));
                    const dropIndex = idx;

                    if (draggedIndex !== dropIndex) {
                    const newList = [...nodeData.relations];
                    const draggedItem = newList[draggedIndex];
                    newList.splice(draggedIndex, 1);
                    newList.splice(dropIndex, 0, draggedItem);
                    updateNodeData('relations', newList);
                    }
                  }}
                  >
                  <div style={{ 
                    flex: 1, 
                    fontSize: '13px', 
                    color: '#e0e0e0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    <span style={{ 
                      display: 'inline-block',
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      backgroundColor: '#4a9960',
                      flexShrink: 0
                    }} />
                    <span style={{ fontWeight: '500' }}>
                      {getTargetNodeLabel(rel)}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {idx > 0 && (
                    <button onClick={() => moveItem(idx, 'up')} style={actionBtnStyle}>↑</button>
                    )}
                    {idx < nodeData.relations.length - 1 && (
                    <button onClick={() => moveItem(idx, 'down')} style={actionBtnStyle}>↓</button>
                    )}
                    <button
                    onClick={() => updateNodeData('relations', nodeData.relations.filter((_, i) => i !== idx))}
                    style={{ ...actionBtnStyle, color: '#ff4d4f' }}
                    >
                    ✕
                    </button>
                  </div>
                  </div>
                  ))}
                  </div>
                  ) : (
              /* --- STANDARD TEXT/NUMBER INPUT --- */
              <input
                type={field.type}
                style={inputStyle}
                value={nodeData[field.key] || ''}
                onChange={(e) => updateNodeData(field.key, e.target.value)}
                onKeyDown={(e) => e.stopPropagation()}
              />
            )}
          </div>
        ))}
      </section>

      <hr style={{ border: 'none', borderTop: '1px solid #333', margin: '24px 0' }} />

      <footer style={{ marginTop: 'auto', marginBottom: '15%' }}>
        <div style={{
          background: '#f8f9fa',
          padding: '12px',
          borderRadius: '8px',
          fontSize: '11px',
          color: '#666',
          lineHeight: '1.6'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>ID:</strong> <span>{primarySelectedNode.id}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <strong>Type:</strong> <span style={{ textTransform: 'capitalize' }}>{nodeData.type}</span>
          </div>
          {primarySelectedNode.data.createdAt && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <strong>Created:</strong>
              <span>{new Date(primarySelectedNode.data.createdAt).toLocaleDateString()}</span>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
};

// Styles
const listItemStyle = {
  display: 'flex',
  alignItems: 'center',
  background: '#2a2a2a',
  border: '1px solid #444',
  padding: '6px 10px',
  borderRadius: '6px',
  marginBottom: '4px'
};

const actionBtnStyle = {
  background: '#333',
  border: '1px solid #555',
  borderRadius: '4px',
  cursor: 'pointer',
  padding: '2px 6px',
  fontSize: '12px',
  color: '#e0e0e0',
  transition: 'background-color 0.2s'
};


/**
 * Export the NodePropertiesPanelComponent as default for clean imports.
 * This component integrates with the main application to provide dynamic
 * property editing capabilities for selected nodes.
 */
export default NodePropertiesPanelComponent;