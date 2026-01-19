/**
 * @fileoverview Application constants and configuration values
 * 
 * Centralized constants for styling, timing, and configuration values
 * used throughout the React Flow application.
 * 
 * @author React Flow Project
 * @created 2026-01-19
 */

// =================================
// STORAGE & PERSISTENCE
// =================================

export const STORAGE_KEYS = {
  NODES: 'nodes',
  EDGES: 'edges',
  PALETTE_VISIBILITY: 'isPaletteVisible',
  FLOW_PERSISTENCE: 'react-flow-persistence'
};

// =================================
// UI DIMENSIONS & SPACING
// =================================

export const UI_CONSTANTS = {
  HEADER_HEIGHT: '60px',
  PALETTE_WIDTH: '220px',
  PALETTE_PADDING: '20px',
  PROPERTIES_PANEL_WIDTH: '320px',
  
  // Floating button dimensions
  FLOATING_BUTTON: {
    SIZE: '40px',
    SMALL_SIZE: '30px',
    BORDER_RADIUS: '50%',
    POSITION_OFFSET: '10px',
    Z_INDEX: 1000
  },
  
  // Animation timing
  TRANSITIONS: {
    PALETTE_DURATION: '0.3s',
    BUTTON_HOVER: '0.2s',
    DEFAULT_EASE: 'ease'
  }
};

// =================================
// COLOR SCHEME
// =================================

export const COLORS = {
  // Header and navigation
  HEADER_BG: '#1a1a1a',
  HEADER_TEXT: 'white',
  BREADCRUMB_ACTIVE: 'rgba(255, 255, 255, 0.6)',
  BREADCRUMB_SEPARATOR: 'rgba(255, 255, 255, 0.4)',
  
  // Buttons
  BUTTON_PRIMARY: '#39A67B',
  BUTTON_SECONDARY: 'transparent',
  BUTTON_BORDER: '#444',
  BUTTON_FLOATING: '#333',
  BUTTON_FLOATING_HOVER: '#555',
  
  // Palette and sidebar
  PALETTE_BG: '#f5f5f5',
  PALETTE_BORDER: '#ddd',
  PALETTE_TEXT: '#222',
  
  // Input fields (dark theme)
  INPUT_BG: '#2a2a2a',
  INPUT_TEXT: '#e0e0e0',
  INPUT_BORDER: '#444',
  INPUT_FOCUS_BORDER: '#64b5f6',
  INPUT_FOCUS_BG: '#333',
  
  // Status and feedback
  SUCCESS: '#4caf50',
  WARNING: '#ff9800',
  ERROR: '#f44336',
  INFO: '#2196f3',
  
  // Text colors
  TEXT_PRIMARY: '#222',
  TEXT_SECONDARY: '#555',
  TEXT_MUTED: '#888',
  TEXT_PLACEHOLDER: '#999'
};

// =================================
// TIMING & DELAYS
// =================================

export const TIMING = {
  TOAST_DURATION: 3000, // 3 seconds
  AUTO_SAVE_DEBOUNCE: 500, // 500ms
  ANIMATION_FAST: 200,
  ANIMATION_NORMAL: 300,
  ANIMATION_SLOW: 500
};

// =================================
// VALIDATION & LIMITS
// =================================

export const LIMITS = {
  MAX_LABEL_LENGTH: 50,
  MAX_DESCRIPTION_LENGTH: 200,
  MAX_RELATIONS_PER_NODE: 10,
  MIN_NODE_DISTANCE: 50
};

// =================================
// KEYBOARD SHORTCUTS
// =================================

export const KEYBOARD = {
  DELETE_KEYS: ['Delete', 'Backspace'],
  MULTI_SELECT: 'Shift',
  COPY: 'Control+C',
  PASTE: 'Control+V',
  UNDO: 'Control+Z',
  REDO: 'Control+Y'
};

// =================================
// DRAG AND DROP
// =================================

export const DRAG_DROP = {
  MIME_TYPE: 'application/reactflow',
  EFFECT_ALLOWED: 'move',
  DROP_EFFECT: 'move'
};