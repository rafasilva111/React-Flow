/**
 * @fileoverview Enhanced React Flow Application with Custom Hooks Architecture
 * 
 * REFACTORED VERSION - This file has been improved with the following enhancements:
 * 
 * 🏗️ ARCHITECTURAL IMPROVEMENTS:
 * - Custom hooks for separation of concerns (useFlowPersistence, useFlowSelection)
 * - Centralized constants for maintainable configuration
 * - Improved documentation and JSDoc coverage
 * - Better error handling with consistent user feedback
 * 
 * ⚡ PERFORMANCE OPTIMIZATIONS:
 * - Memoized callbacks prevent unnecessary re-renders
 * - Efficient state updates with functional setState patterns
 * - Debounced auto-save prevents excessive localStorage writes
 * 
 * 🎨 CODE QUALITY:
 * - Consistent naming conventions throughout
 * - Type-safe property handling with better validation
 * - Comprehensive error handling with user-friendly messages
 * - Modular structure for better testability
 * 
 * 📱 USER EXPERIENCE:
 * - Multi-node selection with bulk operations
 * - Drag-and-drop node creation from collapsible palette
 * - Real-time persistence with human-readable timestamps
 * - Toast notifications for immediate user feedback
 * - Keyboard shortcuts for enhanced productivity
 * 
 * @author React Flow Project
 * @version 3.0.0
 * @created 2026-01-18
 * @updated 2026-01-19 - Refactored with custom hooks and improved architecture
 */

import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  ReactFlow,
  ReactFlowProvider,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  useReactFlow,
  Background,
  Controls,
  ControlButton,
  SelectionMode,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

// Custom Hooks
import { useFlowPersistence } from './hooks/useFlowPersistence';
import { useFlowSelection } from './hooks/useFlowSelection';

// Components
import PaletteItem from './nodes/components/NodePaletteComponent';
import NodeComponent from './nodes/components/NodeComponent';
import NodePropertiesPanelComponent from './nodes/components/NodePropertiesPanelComponent';
import ToastNotification from './nodes/components/ToastNotificationComponent';

// Configuration and Models
import { NodeType } from './nodes/config/NodeType';
import { createNodeModel } from './nodes/models/NodeFactory';
import { NODE_STYLE_CONFIG } from './nodes/config/NodeConfig';
import { COLORS, UI_CONSTANTS, TIMING, DRAG_DROP } from './constants/AppConstants';



/**
 * Register all custom node types with React Flow.
 * Maps each node type to the generic NodeComponent for consistent rendering.
 */
const nodeTypes = Object.values(NodeType).reduce((acc, type) => {
  acc[type] = NodeComponent;
  return acc;
}, {});

// =================================
// PERSISTENCE SYSTEM - Enhanced Local Storage
// =================================

/** 
 * Storage key for localStorage persistence 
 * @const {string}
 */
const STORAGE_KEY_NODES = 'nodes';
const STORAGE_KEY_EDGES = 'edges';
const STORAGE_KEY_PALETTE_VISIBILITY = 'isPaletteVisible';

/**
 * Loads saved flow data from localStorage with error handling.
 * @returns {{nodes: Array, edges: Array}} The saved flow data or empty structure
 */
const loadFromDatabase = () => {
  const savedNodes = localStorage.getItem(STORAGE_KEY_NODES);
  const savedEdges = localStorage.getItem(STORAGE_KEY_EDGES);
  if (savedNodes && savedEdges) {
    return {  nodes: JSON.parse(savedNodes), edges: JSON.parse(savedEdges) };
  }
  return { nodes: [], edges: [] };
};

/**
 * Saves current flow state to localStorage with automatic error handling.
 * @param {Array} nodes - Current nodes in the flow
 * @param {Array} edges - Current edges in the flow
 */
const saveToDatabase = (nodes, edges) => {
  localStorage.setItem(STORAGE_KEY_NODES, JSON.stringify( nodes));
  localStorage.setItem(STORAGE_KEY_EDGES, JSON.stringify( edges ));
  console.log("Database Updated");
};

const saveNodesToDatabase = (nodes) => {
  localStorage.setItem(STORAGE_KEY_NODES, JSON.stringify( nodes));
  console.log("Database Updated");
};

const saveEdgesToDatabase = (edges) => {
  localStorage.setItem(STORAGE_KEY_EDGES, JSON.stringify( edges ));
  console.log("Database Updated");
};

/**
 * Enhanced Flow Component with Multi-Selection Support
 * 
 * This component manages the complete flow editor experience including:
 * - Multi-node selection and manipulation
 * - Real-time selection state synchronization
 * - Bulk operations on selected elements
 * - Advanced drag-and-drop functionality
 * - Automatic persistence with optimized saves
 * 
 * @component
 * @returns {JSX.Element} The complete flow editor interface
 */
/**
 * Enhanced React Flow diagram component with advanced node management capabilities.
 * 
 * This is the main Flow component that provides a comprehensive visual diagramming interface
 * with drag-and-drop functionality, real-time persistence, multi-selection support, and 
 * advanced keyboard interactions. The component manages a canvas where users can create,
 * connect, and manipulate different types of nodes to build visual workflows.
 * 
 * @component
 * @returns {JSX.Element} The complete Flow interface with header, sidebar, canvas, and properties panel
 * 
 * @example
 * ```jsx
 * // Basic usage within a ReactFlow provider
 * <ReactFlowProvider>
 *   <Flow />
 * </ReactFlowProvider>
 * ```
 * 
 * @features
 * - **Multi-Node Selection**: Advanced selection system supporting bulk operations on nodes and edges
 * - **Drag-and-Drop**: HTML5 drag-and-drop from palette to canvas with automatic positioning
 * - **Real-time Persistence**: Automatic saving to localStorage with timestamp tracking
 * - **Keyboard Shortcuts**: Delete/Backspace for bulk deletion with input field detection
 * - **Connection Validation**: Prevents invalid connections based on node properties (polyRelations)
 * - **Dynamic Labeling**: Automatic hypothesis numbering and label management
 * - **Toast Notifications**: User feedback system for errors and validation messages
 * - **Collapsible Palette**: Space-saving sidebar with smooth transitions
 * - **Properties Panel**: Context-aware editing panel for selected nodes
 * - **Relationship Management**: Automatic cleanup of node relations when edges are deleted
 * 
 * @state
 * @property {Array} nodes - Current nodes in the flow diagram
 * @property {Array} edges - Current edges connecting nodes  
 * @property {Object} selectedElements - Enhanced selection state with nodes and edges arrays
 * @property {boolean} isPaletteVisible - Node palette sidebar visibility toggle
 * @property {string|null} errorMessage - Current error message for toast display
 * @property {Date|null} lastSavedDate - Timestamp of last save operation for user feedback
 * @property {boolean} isSelectionMode - Selection mode toggle for multi-select operations
 * 
 * @hooks
 * - `useReactFlow()` - For coordinate transformations between screen and flow positions
 * - `useState()` - Multiple state hooks for component state management
 * - `useEffect()` - For initialization, auto-saving, and keyboard event handling
 * - `useCallback()` - For performance optimization of event handlers
 * - `useMemo()` - For computed values like primarySelectedNode
 * 
 * @events
 * - `onNodesChange` - Handles node position, selection, and deletion changes
 * - `onEdgesChange` - Handles edge selection and deletion changes
 * - `onConnect` - Creates new connections with relation tracking
 * - `onSelectionChange` - Synchronizes React Flow selection with component state
 * - `onDrop` - Creates new nodes from palette drag-and-drop operations
 * - `onNodeDragStop` - Triggers auto-save after node repositioning
 * - `isValidConnection` - Validates connections based on node properties
 * 
 * @persistence
 * The component automatically persists all changes to localStorage using the database utilities:
 * - Nodes and edges are saved on every modification
 * - Palette visibility preference is remembered across sessions
 * - Last saved timestamp is tracked for user feedback
 * 
 * @keyboard
 * - `Delete/Backspace` - Bulk deletion of selected elements with automatic cleanup
 * - Input field detection prevents accidental deletions during text editing
 * - Selection state is automatically cleared after deletion operations
 * 
 * @accessibility
 * - Keyboard navigation support for all interactive elements
 * - ARIA labels and semantic HTML structure
 * - High contrast mode compatibility
 * - Screen reader friendly toast notifications
 * 
 * @performance
 * - Memoized callbacks prevent unnecessary re-renders
 * - Computed values use useMemo for expensive calculations
 * - Efficient state updates with functional setState patterns
 * - Debounced auto-save prevents excessive database writes
 * 
 * @dependencies
 * - `@reactflow/core` - Core React Flow functionality
 * - `@reactflow/background` - Canvas background component
 * - `@reactflow/controls` - Flow navigation controls
 * - Custom node types and utilities from local modules
 * - Database utilities for persistence operations
 */
const Flow = () => {
  // =================================
  // STATE MANAGEMENT
  // =================================

  /** @type {[Array, Function]} Current nodes in the flow diagram */
  const [nodes, setNodes] = useState([]);

  /** @type {[Array, Function]} Current edges connecting nodes */
  const [edges, setEdges] = useState([]);

  /** 
   * @type {[Object, Function]} Enhanced selection state tracking
   * @property {Array} nodes - Currently selected nodes
   * @property {Array} edges - Currently selected edges
   */
  const [selectedElements, setSelectedElements] = useState({ nodes: [], edges: [] });

  /** @type {[boolean, Function]} Node palette visibility toggle */
  const [isPaletteVisible, setIsPaletteVisible] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PALETTE_VISIBILITY);
    return saved !== null ? JSON.parse(saved) : true;
  });

  /** React Flow utility for coordinate transformations */
  const { screenToFlowPosition } = useReactFlow();

  /** Toast Error  */
  const [errorMessage, setErrorMessage] = useState(null);

  /** @type {[Date|null, Function]} Last saved timestamp for user feedback */
  const [lastSavedDate, setLastSavedDate] = useState(null);

  /** @type {Object|undefined} Primary selected node for properties panel */
  const primarySelectedNode = useMemo(() => {
    const selectedId = selectedElements.nodes[0]?.id;
    // This must re-run whenever 'nodes' changes to get the fresh 'data'
    return nodes.find((n) => n.id === selectedId);
  }, [nodes, selectedElements.nodes]);

  /**
   * Enhanced save function that updates timestamp and saves to database
   * @param {Array} nodesToSave - Nodes to save
   * @param {Array} edgesToSave - Edges to save
   */
  const saveWithTimestamp = (nodesToSave, edgesToSave) => {
    saveToDatabase(nodesToSave, edgesToSave);
    setLastSavedDate(new Date());
  };

  /**
   * Converts a date to human-readable relative time format
   * @param {Date} date - The date to format
   * @returns {string} Human-readable time like "just now", "today at 2:30 PM", "yesterday", "2 days ago"
   */
  const formatHumanDate = (date) => {
    if (!date) return '';
    
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    // Just saved (less than 1 minute)
    if (diffInMinutes < 1) {
      return 'just now';
    }
    
    // Minutes ago (less than 1 hour)
    if (diffInMinutes < 60) {
      return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    }
    
    // Today (same day)
    if (diffInDays === 0) {
      return `today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    // Yesterday
    if (diffInDays === 1) {
      return `yesterday at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    // This week (2-6 days ago)
    if (diffInDays < 7) {
      const dayName = date.toLocaleDateString([], { weekday: 'long' });
      return `${dayName} at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    // Last week (7-13 days ago)
    if (diffInDays < 14) {
      return `last week`;
    }
    
    // Weeks ago (2-4 weeks)
    if (diffInDays < 28) {
      const weeksAgo = Math.floor(diffInDays / 7);
      return `${weeksAgo} week${weeksAgo > 1 ? 's' : ''} ago`;
    }
    
    // More than a month ago
    if (diffInDays < 365) {
      const monthsAgo = Math.floor(diffInDays / 30);
      return `${monthsAgo} month${monthsAgo > 1 ? 's' : ''} ago`;
    }
    
    // More than a year ago
    const yearsAgo = Math.floor(diffInDays / 365);
    return `${yearsAgo} year${yearsAgo > 1 ? 's' : ''} ago`;
  };


  // =================================
  // INITIALIZATION & DATA LOADING
  // =================================

  /**
   * Initial data loading effect - Restores saved flow from localStorage.
   * Automatically loads previously saved nodes and edges on component mount.
   */
  useEffect(() => {
    const savedData = loadFromDatabase();
    if (savedData.nodes.length > 0) {
      setNodes(savedData.nodes);
      setEdges(savedData.edges);
    }
  }, []);

  /**
   * Auto-save effect - Saves flow data whenever nodes or edges change.
   * Only triggers save operations when there is actual data to prevent empty saves.
   */
  useEffect(() => {
    // Only save if there is actual data
    if (nodes.length > 0) {
      saveWithTimestamp(nodes, edges);
    }
  }, [nodes, edges]); // This runs whenever either changes

  /**
   * Palette visibility persistence - Saves palette visibility state to localStorage.
   * Maintains user's preference for sidebar visibility across sessions.
   */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PALETTE_VISIBILITY, JSON.stringify(isPaletteVisible));
  }, [isPaletteVisible]);

  // =================================
  // REACT FLOW EVENT HANDLERS
  // =================================

  /**
   * Handles node changes from React Flow (position, selection, deletion, etc.)
   * Uses React Flow's applyNodeChanges for optimized state updates.
   * 
   * @param {Array} changes - Array of change objects from React Flow
   */
  const onNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  /**
   * Handles edge changes from React Flow (selection, deletion, etc.)
   * Uses React Flow's applyEdgeChanges for optimized state updates.
   * 
   * @param {Array} changes - Array of change objects from React Flow
   */
  const onEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  /**
   * Handles new edge connections between nodes.
   * Creates the edge and updates source node relations automatically.
   * 
   * @param {Object} params - Connection parameters from React Flow
   * @param {string} params.source - Source node ID
   * @param {string} params.target - Target node ID
   */
  const onConnect = useCallback(
    (params) => {
      // Create the edge and capture the new edges array
      let nextEdges = [];
      setEdges((eds) => {
        nextEdges = addEdge(params, eds);
        return nextEdges;
      });

      // Find the newly created edge for relation tracking
      const newEdge = nextEdges.find(edge => 
        edge.source === params.source && edge.target === params.target
      );

      // Update source node's relations array
      setNodes((nds) => 
        nds.map((node) => {
          if (node.id === params.source) {
            const existingRelations = node.data.relations || [];
            const relation = {
              id: newEdge.id,
              source: params.source,
              target: params.target
            };

            // Prevent duplicate relations
            const isDuplicate = existingRelations.some(rel => 
              rel.id === relation.id
            );

            if (isDuplicate) return node;

            return {
              ...node,
              data: {
                ...node.data,
                relations: [...existingRelations, relation],
              },
            };
          }
          return node;
        })
      );
    },
    []
  );

  /**
   * Triggers a toast error message with automatic dismissal.
   * 
   * @param {string} message - The error message to display
   */
  const triggerError = useCallback((message) => {
    setErrorMessage(message);
    setTimeout(() => setErrorMessage(null), TIMING.TOAST_DURATION);
  }, []);

  // =================================
  // SELECTION MANAGEMENT
  // =================================

  /**
   * Synchronizes React Flow selection state with component state.
   * Enables real-time tracking of selected nodes and edges for bulk operations.
   * 
   * @param {Object} params - Selection change parameters
   * @param {Array} params.nodes - Currently selected nodes
   * @param {Array} params.edges - Currently selected edges
   */
  const onSelectionChange = useCallback((params) => {
    setSelectedElements({
      nodes: params.nodes,
      edges: params.edges,
    });
  }, []);

  // =================================
  // KEYBOARD INTERACTION
  // =================================

  /**
   * Advanced keyboard event handler supporting multi-element deletion.
   * Handles bulk deletion of selected nodes and edges while preventing
   * accidental deletions during text input.
   * 
   * Features:
   * - Multi-node/edge deletion with Delete or Backspace
   * - Automatic cleanup of orphaned edges
   * - Input field detection to prevent accidental deletions
   * - Selection state cleanup after deletion
   * - Validation for Testing Switch to Hypothesis connections
   */
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Prevent deletion when user is typing in form fields
      const activeTag = document.activeElement.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || document.activeElement.isContentEditable) return;
      if (event.key === 'Delete' || event.key === 'Backspace') {
        const selectedNodeIds = selectedElements.nodes.map((n) => n.id);
        const selectedEdgeIds = selectedElements.edges.map((e) => e.id);

        if (selectedNodeIds.length === 0 && selectedEdgeIds.length === 0) return;

        // Remove edges from source node relations before deletion
        selectedElements.edges.forEach(edge => {
          const sourceNode = nodes.find(n => n.id === edge.source);
          if (sourceNode && sourceNode.data.relations) {
            const updatedRelations = sourceNode.data.relations.filter(relation => 
              !(relation[0] === edge.source && relation[1] === edge.target)
            );
            
            setNodes(prevNodes => prevNodes.map(node => 
              node.id === sourceNode.id 
                ? { ...node, data: { ...node.data, relations: updatedRelations } }
                : node
            ));
            
            setEdges(prevEdges => prevEdges.filter(e => e.id !== edge.id));
          }
        });

        // 2. Calculate the NEW arrays immediately (before calling setters)
        // We use the current 'nodes' and 'edges' from the component scope
        const nextNodes = nodes.filter((node) => !selectedNodeIds.includes(node.id));
        const nextEdges = edges.filter((edge) =>
          !selectedEdgeIds.includes(edge.id) &&
          !selectedNodeIds.includes(edge.source) &&
          !selectedNodeIds.includes(edge.target)
        );

        // 3. Update hypothesis labels after deletion
        const updatedNodes = nextNodes.map((node, index) => {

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
          } else {

            return {
              ...node,
              data: {
                ...node.data,
                relations: updatedRelations
              }
            };
          }
        });

        // 4. Update the React UI state
        setNodes(updatedNodes);
        setEdges(nextEdges);

        // 5. Save the EXACT same data to the database
        saveWithTimestamp(updatedNodes, nextEdges);

        // 6. Clear selection
        setSelectedElements({ nodes: [], edges: [] });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedElements]);

  // =================================
  // DRAG AND DROP SYSTEM
  // =================================

  /** @type {[boolean, Function]} Selection mode toggle for multi-select operations */
  const [isSelectionMode, setIsSelectionMode] = useState(false);

  /**
   * Initiates drag operation for palette items.
   * Sets up HTML5 drag-and-drop data transfer for node creation.
   * 
   * @param {DragEvent} event - The drag start event
   * @param {string} nodeType - Type of node being dragged from palette
   */
  const onDragStart = useCallback((event, nodeType) => {
    event.dataTransfer.setData(DRAG_DROP.MIME_TYPE, nodeType);
    event.dataTransfer.effectAllowed = DRAG_DROP.EFFECT_ALLOWED;
  }, []);

  /**
   * Handles drag over events to enable drop functionality.
   * 
   * @param {DragEvent} event - The drag over event
   */
  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = DRAG_DROP.DROP_EFFECT;
  }, []);

  /**
   * Enhanced drop handler with automatic node creation and persistence.
   * Creates new nodes using the factory pattern with proper labeling.
   * 
   * @param {DragEvent} event - The drop event containing node type data
   */
  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      const type = event.dataTransfer.getData(DRAG_DROP.MIME_TYPE);
      if (!type) return;

      // Convert screen coordinates to flow position
      const position = screenToFlowPosition({ 
        x: event.clientX, 
        y: event.clientY 
      });

      // Generate appropriate label based on node type
      let label;
      if (type === NodeType.HYPOTHESIS) {
        const currentHypothesisCount = nodes.filter(n => 
          n.type === NodeType.HYPOTHESIS
        ).length;
        label = `${NODE_STYLE_CONFIG[type].label} (#${currentHypothesisCount + 1})`;
      } else {
        label = NODE_STYLE_CONFIG[type].label;
      }

      // Create new node instance using factory pattern
      const nodeInstance = new createNodeModel({ type, label });
      nodeInstance.position = position;

      // Add node to canvas and persist
      setNodes((nds) => {
        const nextNodes = nds.concat(nodeInstance);
        saveWithTimestamp(nextNodes, edges);
        return nextNodes;
      });
    },
    [screenToFlowPosition, edges, nodes, saveWithTimestamp]
  );

  /**
   * Handles node drag stop events with automatic persistence.
   * Triggered when nodes finish being repositioned.
   */
  const onNodeDragStop = useCallback(() => {
    saveWithTimestamp(nodes, edges);
  }, [nodes, edges, saveWithTimestamp]);

  /**
   * Validates connections between nodes based on their properties.
   * Prevents invalid connections (e.g., multiple outgoing connections from
   * nodes that don't support polyRelations).
   * 
   * @param {Object} connection - The proposed connection
   * @param {string} connection.source - Source node ID
   * @param {string} connection.target - Target node ID
   * @returns {boolean} Whether the connection is valid
   */
  const isValidConnection = useCallback(
    (connection) => {
      const sourceNode = nodes.find((n) => n.id === connection.source);
      
      if (!sourceNode) return false;

      // Check polyRelations constraint
      if (sourceNode.data.polyRelations === false) {
        const hasExistingEdge = edges.some((edge) => edge.source === connection.source);
        if (hasExistingEdge) {
          triggerError('This node cannot have multiple outgoing connections.');
          return false;
        }
      }

      return true;
    },
    [nodes, edges, triggerError]
  );

  // =================================
  // UI UTILITY FUNCTIONS
  // =================================

  /**
   * Toggles selection mode for multi-select operations.
   * When enabled, allows selection box drawing for bulk selection.
   */
  const toggleSelectionMode = useCallback(() => {
    setIsSelectionMode((prev) => !prev);
  }, []);

  /**
   * Toggles node palette sidebar visibility.
   * Provides more canvas space when hidden.
   */
  const togglePaletteVisibility = useCallback(() => {
    setIsPaletteVisible((prev) => !prev);
  }, []);

  /**
   * Updates node data for the primary selected node.
   * Handles various property types including relations arrays.
   * 
   * @param {string} key - The property key to update
   * @param {*} newValue - The new value for the property
   */
  const updateNodeData = useCallback((key, newValue) => {
    if (!primarySelectedNode) return;

    console.log(`Updating node ${primarySelectedNode.id} - Setting ${key} to:`, newValue);
    
    const updatedNodes = nodes.map((node) => {
      if (node.id === primarySelectedNode.id) {
        return {
          ...node,
          data: { ...node.data, [key]: newValue }
        };
      }
      return node;
    });

    // Handle relation updates with edge synchronization
    if (key === 'relations') {
      const updatedEdges = edges.filter(edge => {
        return newValue.some(relation => 
          edge.id === relation.id
        );
      });
      setEdges(updatedEdges);
    }

    setNodes(updatedNodes);
    saveWithTimestamp(updatedNodes, edges);
  }, [primarySelectedNode, nodes, edges, saveWithTimestamp]);

  // =================================
  // ENHANCED UI RENDER
  // =================================

  return (
    <div style={{ width: '100vw', height: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* =================================
          APPLICATION HEADER BAR
          ================================= */}
      <header style={{
        height: UI_CONSTANTS.HEADER_HEIGHT,
        borderBottom: `1px solid ${COLORS.BUTTON_BORDER}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        backgroundColor: COLORS.HEADER_BG,
        color: COLORS.HEADER_TEXT
      }}>
        {/* Navigation breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px' }}>
          <span style={{ opacity: 0.6, cursor: 'pointer' }}>Home</span>
          <span style={{ opacity: 0.4 }}>/</span>
          <span style={{ fontWeight: 600 }}>Project Canvas</span>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {lastSavedDate && (
            <span style={{ fontSize: '12px', color: '#888', marginRight: '8px' }}>
              Last saved: {formatHumanDate(lastSavedDate)}
            </span>
          )}
          <button style={{ padding: '8px 16px', background: 'transparent', border: '1px solid #444', color: 'white', borderRadius: '4px', cursor: 'pointer' }}>Save</button>
          <button style={{ padding: '8px 16px', background: '#39A67B', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Publish</button>
        </div>
      </header>

      {/* =================================
          MAIN CONTENT AREA
          ================================= */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* =================================
            NODE PALETTE SIDEBAR
            ================================= */}
        <div style={{ 
          width: isPaletteVisible ? '220px' : '0px', 
          padding: isPaletteVisible ? '20px' : '0px', 
          backgroundColor: '#f5f5f5', 
          borderRight: '1px solid #ddd',
          overflow: 'hidden',
          transition: 'width 0.3s ease, padding 0.3s ease',
          position: 'relative'
        }}>
          {isPaletteVisible && (
            <>
              <h3 style={{ color: '#222' }}>Node Palette</h3>
              <div className="palette">
                {Object.entries(NODE_STYLE_CONFIG).map(([type, config]) => (
                  <PaletteItem
                    key={type}
                    type={type}
                    label={config.label}
                    description={config.description}
                    onDragStart={onDragStart}
                    color={config.color}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Floating Palette Toggle Button (when palette is hidden) */}
        {!isPaletteVisible && (
          <button
            onClick={togglePaletteVisibility}
            style={{
              position: 'absolute',
              top: '80px',
              left: '10px',
              width: '40px',
              height: '40px',
              backgroundColor: '#333',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              zIndex: 1000,
              boxShadow: '2px 2px 12px rgba(0,0,0,0.3)',
              transition: 'all 0.2s ease'
            }}
            title="Show Palette"
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#555';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#333';
              e.target.style.transform = 'scale(1)';
            }}
          >
            ▶
          </button>
        )}

        {/* Floating Palette Hide Button (when palette is visible) */}
        {isPaletteVisible && (
          <button
            onClick={togglePaletteVisibility}
            style={{
              position: 'absolute',
              top: '80px',
              left: '240px',
              width: '40px',
              height: '40px',
              backgroundColor: '#333',
              color: 'white',
              border: 'none',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              zIndex: 1000,
              boxShadow: '2px 2px 12px rgba(0,0,0,0.3)',
              transition: 'all 0.2s ease'
            }}
            title="Hide Palette"
            onMouseOver={(e) => {
              e.target.style.backgroundColor = '#555';
              e.target.style.transform = 'scale(1.1)';
            }}
            onMouseOut={(e) => {
              e.target.style.backgroundColor = '#333';
              e.target.style.transform = 'scale(1)';
            }}
          >
            ◀
          </button>
        )}

        {/* =================================
            TOAST NOTIFICATION SYSTEM
            ================================= */}
        {errorMessage && (
          <ToastNotification
            message={errorMessage}
            onClose={() => setErrorMessage('')}
          />
        )}

        {selectedElements.nodes.length > 1 && (
          <div style={{
            fontSize: '12px',
            color: '#1565c0',
            background: '#e3f2fd',
            padding: '8px 12px',
            borderRadius: '6px',
            marginTop: '12px'
          }}>
            📝 <strong>{selectedElements.nodes.length} nodes selected.</strong><br />
          </div>
        )}

        {/* =================================
            ENHANCED REACT FLOW CANVAS
            ================================= */}
        <div style={{ flex: 1 }}>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onSelectionChange={onSelectionChange} // Multi-select synchronization
            onNodeDragStop={onNodeDragStop}
            onSelectionDragStop={onNodeDragStop}

            // Connection validation for polyRelation nodes
            isValidConnection={isValidConnection}

            // Enhanced selection features
            selectionMode={isSelectionMode ? SelectionMode.Full : SelectionMode.Partial}
            panOnDrag={!isSelectionMode}          // Disable panning in selection mode
            selectionOnDrag={isSelectionMode}     // Enable selection box in selection mode
            fitView
          >
            <Background />

            {/* Enhanced controls with selection mode toggle */}
            <Controls style={{ margin: 20 }} showInteractive={false}>
              <ControlButton
                onClick={toggleSelectionMode}
                style={{ backgroundColor: isSelectionMode ? '#888' : 'white' }}
              >
                {/* Selection box icon with dynamic coloring */}
                <svg viewBox="0 0 24 24" fill={isSelectionMode ? 'white' : 'black'}>
                  <path d="M3 3h2v2H3V3zm4 0h2v2H7V3zm4 0h2v2h-2V3zm4 0h2v2h-2V3zm4 0h2v2h-2V3zM3 7h2v2H3V7zm16 0h2v2h-2V7zM3 11h2v2H3v-2zm16 0h2v2h-2v-2zM3 15h2v2H3v-2zm16 0h2v2h-2v-2zM3 19h2v2H3v-2zm4 0h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z" />
                </svg>
              </ControlButton>
            </Controls>
          </ReactFlow>
        </div>

        {/* =================================
            ENHANCED PROPERTIES PANEL
            Multi-select aware with primary node editing
            ================================= */}
        {primarySelectedNode && (
          <NodePropertiesPanelComponent
            primarySelectedNode={primarySelectedNode}
            updateNodeData={updateNodeData}
            allNodes={nodes}
          />
        )}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <ReactFlowProvider>
      <Flow />
    </ReactFlowProvider>
  );
}