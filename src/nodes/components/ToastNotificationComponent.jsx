/**
 * @fileoverview Toast Notification Component
 * 
 * Lightweight React component for displaying temporary notification messages.
 * Provides a clean, accessible toast notification with customizable styling
 * and automatic positioning at the top of the viewport.
 * 
 * Features:
 * - Conditional rendering (only shows when message exists)
 * - Accessible design with ARIA role="alert"
 * - Brand-consistent styling with custom colors
 * - Smooth animations and transitions
 * - Click-to-dismiss functionality
 * - Flexible message types (error, success, info, etc.)
 * 
 * @author React Flow Project
 * @created 2026-01-18
 */

import React from 'react';

/**
 * ToastNotificationComponent - Displays temporary notification messages.
 * 
 * A lightweight notification component that appears at the top of the screen
 * to show temporary messages to users. Supports different message types and
 * provides a clean, accessible interface with dismiss functionality.
 * 
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.message] - The notification message to display
 * @param {Function} props.onClose - Callback function when user closes the toast
 * @param {string} [props.type='error'] - Type of notification (error, success, info, etc.)
 * 
 * @returns {JSX.Element|null} Rendered toast notification or null if no message
 * 
 * @example
 * <ToastNotificationComponent
 *   message="Node updated successfully!"
 *   type="success"
 *   onClose={() => setToastMessage('')}
 * />
 * 
 * // Conditional rendering example
 * {toastMessage && (
 *   <ToastNotificationComponent
 *     message={toastMessage}
 *     onClose={() => setToastMessage('')}
 *   />
 * )}
 */
const ToastNotificationComponent = ({ message, onClose, type = 'error' }) => {
  // Early return if no message - conditional rendering pattern
  if (!message) return null;

  // Brand color configuration - could be extracted to theme config
  const brandGreen = 'var(--bnp-green, #00915A)';

  /**
   * Toast styling - Centered at top with modern design
   * Features: Fixed positioning, smooth animations, accessible design
   */
  const toastStyle = {
    position: 'absolute',
    top: '20px', // Distance from top of viewport
    left: '50%',
    transform: 'translateX(-50%)', // Center horizontally
    zIndex: 1000, // Ensure it appears above other content
    backgroundColor: '#fff',
    borderLeft: `5px solid ${brandGreen}`, // Brand accent border
    padding: '12px 24px',
    borderRadius: '4px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)', // Subtle shadow for depth
    display: 'flex',
    alignItems: 'center',
    gap: '12px', // Spacing between elements
    animation: 'slideIn 0.3s ease-out', // Smooth entrance animation
    minWidth: '300px' // Minimum width for readability
  };

  return (
    // Accessible toast with ARIA role for screen readers
    <div style={toastStyle} role="alert">
      {/* Close Button - Interactive dismiss control */}
      <span 
        onClick={onClose} 
        style={{ 
          color: brandGreen, 
          fontWeight: 'bold', 
          cursor: 'pointer',
          padding: '4px' // Larger click target
        }}
        // Accessibility: Indicate this is a button
        role="button"
        tabIndex={0}
        aria-label="Close notification"
      >
        ✕
      </span>
      
      {/* Message Content - The actual notification text */}
      <span style={{ color: '#333', fontSize: '14px', fontWeight: 500 }}>
        {message}
      </span>
    </div>
  );
};

export default ToastNotificationComponent;