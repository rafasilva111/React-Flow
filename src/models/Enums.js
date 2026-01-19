/**
 * @fileoverview Application Enumerations and Constants
 * 
 * This file contains enumerated values, constants, and type definitions used
 * throughout the React Flow application. It provides a centralized location
 * for managing application-wide constants and enumerated values.
 * 
 * Categories:
 * - Node-related enumerations
 * - Status and state constants  
 * - UI/Display constants
 * - Configuration enumerations
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

/**
 * @section Node Status Enumerations
 * Constants for tracking node states and statuses.
 */

/**
 * Standard node status values.
 * @readonly
 * @enum {string}
 */
export const NodeStatus = Object.freeze({
  /** Node is inactive/not started */
  IDLE: 'idle',
  /** Node is currently being processed */
  IN_PROGRESS: 'in-progress', 
  /** Node processing is complete */
  DONE: 'done',
  /** Node encountered an error */
  ERROR: 'error',
  /** Node is paused/suspended */
  PAUSED: 'paused'
});

/**
 * @section Confidence Levels
 * Enumeration for confidence levels used in hypothesis and action nodes.
 */

/**
 * Confidence level categories.
 * @readonly
 * @enum {string}
 */
export const ConfidenceLevel = Object.freeze({
  /** Very low confidence (0.0 - 0.2) */
  VERY_LOW: 'very-low',
  /** Low confidence (0.2 - 0.4) */
  LOW: 'low',
  /** Medium confidence (0.4 - 0.6) */
  MEDIUM: 'medium',
  /** High confidence (0.6 - 0.8) */
  HIGH: 'high',
  /** Very high confidence (0.8 - 1.0) */
  VERY_HIGH: 'very-high'
});

/**
 * @section UI Constants
 * Constants for user interface elements and styling.
 */

/**
 * Default dimensions for various UI elements.
 * @readonly
 * @enum {number}
 */
export const UIDimensions = Object.freeze({
  /** Default node width in pixels */
  NODE_WIDTH: 180,
  /** Default node height in pixels */
  NODE_HEIGHT: 100,
  /** Default badge size in pixels */
  BADGE_SIZE: 22,
  /** Default border radius in pixels */
  BORDER_RADIUS: 12
});

/**
 * @section Future Enumerations
 * Placeholder section for additional enumerations as the application grows.
 * 
 * Potential additions:
 * - NodePriority (LOW, MEDIUM, HIGH, CRITICAL)
 * - ConnectionType (SEQUENTIAL, CONDITIONAL, PARALLEL)
 * - ValidationState (VALID, INVALID, PENDING, UNKNOWN)
 */



