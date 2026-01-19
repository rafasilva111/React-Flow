/**
 * @fileoverview Hypothesis Node Model
 * 
 * Specialized node model for representing hypotheses, assumptions, and theories
 * in workflow diagrams. Extends the base NodeModel to include confidence tracking
 * and hypothesis-specific functionality.
 * 
 * Use Cases:
 * - Scientific hypothesis tracking
 * - Business assumption modeling
 * - A/B testing scenarios
 * - Research workflow management
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import { NodeModel } from './NodeModel';

/**
 * Hypothesis Node Model - Represents hypotheses and assumptions with confidence levels.
 * 
 * This specialized node model is designed for representing hypotheses, theories,
 * or assumptions in workflows. It includes confidence tracking to indicate
 * the strength or likelihood of the hypothesis being correct.
 * 
 * @class HypothesisNodeModel
 * @extends NodeModel
 * 
 * @example
 * // Create a hypothesis node for user behavior
 * const userHypothesis = new HypothesisNodeModel({
 *   label: 'Users prefer mobile interface',
 *   confidence: 0.75
 * });
 * 
 * // Check if it's a high confidence hypothesis
 * if (userHypothesis.isHighConfidence()) {
 *   console.log('This hypothesis has high confidence!');
 * }
 */
export class HypothesisNodeModel extends NodeModel {
  /**
   * Creates a new HypothesisNodeModel instance.
   * 
   * @param {Object} config - Configuration object for the hypothesis node
   * @param {string} [config.id] - Optional custom node ID
   * @param {string} [config.label='Hypothesis'] - Display label for the hypothesis
   * @param {number} [config.confidence=0.5] - Confidence level (0.0 to 1.0)
   */
  constructor({ id, label = 'Hypothesis', description = 'Set a description in properties' }) {
    super({
      id,
      type: 'hypothesis',
      label,
      description
    });

  }
}
