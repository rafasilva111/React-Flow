/**
 * @fileoverview Custom hook for flow data persistence and auto-save functionality
 * 
 * Manages loading, saving, and timestamp tracking for React Flow data persistence.
 * Provides automatic saving with human-readable timestamps and localStorage management.
 * 
 * @author React Flow Project
 * @created 2026-01-19
 */

import { useState, useEffect, useCallback } from 'react';

// Storage keys constants
const STORAGE_KEYS = {
  NODES: 'nodes',
  EDGES: 'edges',
  PALETTE_VISIBILITY: 'isPaletteVisible'
};

/**
 * Custom hook for managing flow data persistence with auto-save functionality.
 * 
 * @returns {Object} Persistence utilities and state
 * @returns {Date|null} returns.lastSavedDate - Timestamp of last save operation
 * @returns {Function} returns.saveWithTimestamp - Enhanced save function with timestamp
 * @returns {Function} returns.loadInitialData - Loads saved data from localStorage
 * @returns {Function} returns.formatHumanDate - Formats dates in human-readable format
 */
export const useFlowPersistence = () => {
  const [lastSavedDate, setLastSavedDate] = useState(null);

  /**
   * Loads saved flow data from localStorage with error handling.
   * @returns {{nodes: Array, edges: Array}} The saved flow data or empty structure
   */
  const loadInitialData = useCallback(() => {
    try {
      const savedNodes = localStorage.getItem(STORAGE_KEYS.NODES);
      const savedEdges = localStorage.getItem(STORAGE_KEYS.EDGES);
      
      if (savedNodes && savedEdges) {
        return {
          nodes: JSON.parse(savedNodes),
          edges: JSON.parse(savedEdges)
        };
      }
    } catch (error) {
      console.warn('Failed to load saved data:', error);
    }
    return { nodes: [], edges: [] };
  }, []);

  /**
   * Saves flow data to localStorage with timestamp tracking.
   * @param {Array} nodes - Current nodes in the flow
   * @param {Array} edges - Current edges in the flow
   */
  const saveWithTimestamp = useCallback((nodes, edges) => {
    try {
      localStorage.setItem(STORAGE_KEYS.NODES, JSON.stringify(nodes));
      localStorage.setItem(STORAGE_KEYS.EDGES, JSON.stringify(edges));
      setLastSavedDate(new Date());
      console.log('Database Updated');
    } catch (error) {
      console.error('Failed to save data:', error);
    }
  }, []);

  /**
   * Formats a date to human-readable relative time.
   * @param {Date} date - The date to format
   * @returns {string} Human-readable time like "just now", "today at 2:30 PM"
   */
  const formatHumanDate = useCallback((date) => {
    if (!date) return '';
    
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    // Just saved (less than 1 minute)
    if (diffInMinutes < 1) return 'just now';
    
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
    if (diffInDays < 14) return 'last week';
    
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
  }, []);

  return {
    lastSavedDate,
    saveWithTimestamp,
    loadInitialData,
    formatHumanDate
  };
};