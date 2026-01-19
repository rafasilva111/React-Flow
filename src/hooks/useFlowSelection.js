/**
 * @fileoverview Custom hook for React Flow selection management
 * 
 * Provides enhanced selection state management with multi-selection support,
 * keyboard interaction handling, and bulk operations for React Flow diagrams.
 * 
 * @author React Flow Project
 * @created 2026-01-19
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { NodeType } from '../nodes/config/NodeType';
import { NODE_STYLE_CONFIG } from '../nodes/config/NodeConfig';

/**
 * Custom hook for managing React Flow selection state and operations.
 * 
 * @param {Array} nodes - Current nodes in the flow
 * @param {Array} edges - Current edges in the flow
 * @param {Function} setNodes - Node setter function
 * @param {Function} setEdges - Edge setter function
 * @param {Function} saveWithTimestamp - Save function with timestamp
 * 
 * @returns {Object} Selection management utilities
 * @returns {Object} returns.selectedElements - Current selection state
 * @returns {Function} returns.setSelectedElements - Selection state setter
 * @returns {Object|null} returns.primarySelectedNode - Primary selected node
 * @returns {Function} returns.onSelectionChange - Selection change handler
 */
export const useFlowSelection = (nodes, edges, setNodes, setEdges, saveWithTimestamp) => {
  // Selection state management
  const [selectedElements, setSelectedElements] = useState({ nodes: [], edges: [] });

  // Compute primary selected node
  const primarySelectedNode = useMemo(() => {
    const selectedId = selectedElements.nodes[0]?.id;
    return nodes.find((n) => n.id === selectedId);
  }, [nodes, selectedElements.nodes]);

  /**
   * React Flow selection change handler.
   * Synchronizes selection state with React Flow's internal selection.
   */
  const onSelectionChange = useCallback((params) => {
    setSelectedElements({
      nodes: params.nodes,
      edges: params.edges,
    });
  }, []);

  /**
   * Enhanced keyboard deletion handler with safety checks.
   * Handles multi-element deletion while preventing accidental deletions.
   */
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Prevent deletion during text input
      const activeTag = document.activeElement.tagName.toLowerCase();
      const isTextInput = activeTag === 'input' || activeTag === 'textarea' || 
                         document.activeElement.isContentEditable;
      
      if (isTextInput) return;

      // Handle deletion keys
      if (event.key === 'Delete' || event.key === 'Backspace') {
        const selectedNodeIds = selectedElements.nodes.map((n) => n.id);
        const selectedEdgeIds = selectedElements.edges.map((e) => e.id);

        if (selectedNodeIds.length === 0 && selectedEdgeIds.length === 0) return;

        // Perform deletion with relation cleanup
        const nextNodes = nodes.filter((node) => !selectedNodeIds.includes(node.id));
        const nextEdges = edges.filter((edge) =>
          !selectedEdgeIds.includes(edge.id) &&
          !selectedNodeIds.includes(edge.source) &&
          !selectedNodeIds.includes(edge.target)
        );

        // Update remaining nodes (hypothesis renumbering and relation cleanup)
        const updatedNodes = nextNodes.map((node) => {
          const updatedRelations = (node.data.relations || []).filter(relationId =>
            !selectedNodeIds.includes(relationId)
          );

          if (node.type === NodeType.HYPOTHESIS) {
            const hypothesisNodes = nextNodes.filter(n => n.type === NodeType.HYPOTHESIS);
            const hypothesisIndex = hypothesisNodes.findIndex(n => n.id === node.id);
            
            return {
              ...node,
              data: {
                ...node.data,
                label: `${NODE_STYLE_CONFIG[NodeType.HYPOTHESIS].label} (#${hypothesisIndex + 1})`,
                relations: updatedRelations
              }
            };
          }

          return {
            ...node,
            data: { ...node.data, relations: updatedRelations }
          };
        });

        // Apply changes
        setNodes(updatedNodes);
        setEdges(nextEdges);
        saveWithTimestamp(updatedNodes, nextEdges);
        setSelectedElements({ nodes: [], edges: [] });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedElements, nodes, edges, setNodes, setEdges, saveWithTimestamp]);

  return {
    selectedElements,
    setSelectedElements,
    primarySelectedNode,
    onSelectionChange
  };
};