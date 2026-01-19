# React Flow Application Documentation

## 📋 Overview

This React Flow application is a comprehensive node-based workflow editor with advanced features including multi-selection, dynamic properties editing, and persistent storage. The codebase follows modern React patterns with comprehensive TypeScript-style JSDoc documentation.

## 🏗️ Architecture

### Core Components

#### **Application Entry Points**
- [`src/main.jsx`](src/main.jsx) - Application bootstrap and React root initialization
- [`src/App.jsx`](src/App.jsx) - Main flow editor with multi-selection support

#### **Node Components** 
- [`src/nodes/components/NodeComponent.jsx`](src/nodes/components/NodeComponent.jsx) - Universal node renderer
- [`src/nodes/components/NodePaletteComponent.jsx`](src/nodes/components/NodePaletteComponent.jsx) - Draggable palette items
- [`src/nodes/components/NodePropertiesPanelComponent.jsx`](src/nodes/components/NodePropertiesPanelComponent.jsx) - Dynamic properties editor
- [`src/nodes/components/ToastNotificationComponent.jsx`](src/nodes/components/ToastNotificationComponent.jsx) - Notification system

#### **Configuration Files**
- [`src/nodes/config/NodeType.js`](src/nodes/config/NodeType.js) - Node type enumeration
- [`src/nodes/config/NodeConfig.js`](src/nodes/config/NodeConfig.js) - Visual styling configuration
- [`src/nodes/config/NodeFieldsConfig.js`](src/nodes/config/NodeFieldsConfig.js) - Dynamic form fields configuration

#### **Model Classes**
- [`src/nodes/models/NodeModel.js`](src/nodes/models/NodeModel.js) - Base node model class
- [`src/nodes/models/StatusNodeModel.js`](src/nodes/models/StatusNodeModel.js) - Status/state tracking nodes
- [`src/nodes/models/HypothesisNodeModel.js`](src/nodes/models/HypothesisNodeModel.js) - Hypothesis nodes with confidence levels
- [`src/nodes/models/ActionNodeModel.js`](src/nodes/models/ActionNodeModel.js) - Action/task nodes with priorities
- [`src/nodes/models/TestingSwitchNodeModel.js`](src/nodes/models/TestingSwitchNodeModel.js) - Decision/switch nodes
- [`src/nodes/models/NodeFactory.js`](src/nodes/models/NodeFactory.js) - Factory pattern for node creation

#### **Shared Infrastructure**
- [`src/models/Models.js`](src/models/Models.js) - Extended model definitions
- [`src/models/Enums.js`](src/models/Enums.js) - Application-wide constants and enumerations

## ✨ Enhanced Features

### Multi-Selection Support
- **Selection Modes**: Full and partial selection with visual feedback
- **Bulk Operations**: Delete multiple nodes and edges simultaneously
- **Real-time Sync**: Selection state tracked across components
- **Keyboard Shortcuts**: Delete/Backspace for bulk deletion

### Dynamic Properties Panel
- **Type-Aware Fields**: Automatically adapts to selected node type
- **Field Types**: Text inputs, select dropdowns, and more
- **Real-time Updates**: Changes persist immediately to localStorage
- **Multi-Select Awareness**: Shows primary node when multiple selected

### Persistence System
- **Auto-Save**: Automatic localStorage persistence on all operations
- **Data Recovery**: Restores previous session on application load
- **Error Handling**: Graceful handling of storage failures

### User Experience
- **Toast Notifications**: User feedback for operations
- **Visual Feedback**: Selection states, hover effects, transitions
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support

## 🎨 Styling System

### Color Palette (Material Design)
- **Status Nodes**: `#4CAF50` (Green) - Active/positive states
- **Hypothesis Nodes**: `#FFC107` (Amber) - Ideas and theories  
- **Action Nodes**: `#2196F3` (Blue) - Actionable items
- **Testing Switch Nodes**: `#9C27B0` (Purple) - Decision points

### Design Patterns
- **Modern UI**: Rounded corners, subtle shadows, smooth transitions
- **Consistent Spacing**: 8px grid system for margins and padding
- **Typography**: System font stack with optimized rendering
- **Responsive**: Adapts to different screen sizes and orientations

## 🔧 Configuration

### Adding New Node Types

1. **Define Type**: Add to `NodeType.js` enumeration
2. **Create Model**: Extend `NodeModel` class in new file
3. **Add Styling**: Configure colors/badges in `NodeConfig.js`
4. **Define Fields**: Add form fields in `NodeFieldsConfig.js`
5. **Update Factory**: Add case to `NodeFactory.js`

### Customizing Fields

Edit `NodeFieldsConfig.js` to add/modify fields:
```javascript
[NodeType.YOUR_TYPE]: [
  { key: 'fieldName', label: 'Field Label', type: 'text' },
  { key: 'priority', label: 'Priority', type: 'select', options: ['Low', 'High'] }
]
```

### Styling Customization

Modify `NodeConfig.js` for visual changes:
```javascript
[NodeType.YOUR_TYPE]: {
  label: 'Display Name',
  description: 'Helpful description',
  color: '#HEX_COLOR',
  badgeText: 'X'
}
```

## 📱 Usage Patterns

### Creating Nodes
1. Drag from palette onto canvas
2. Node appears with default properties
3. Select node to edit in properties panel

### Multi-Selection
1. Click selection mode toggle in controls
2. Draw selection box around multiple nodes
3. Use Delete/Backspace for bulk operations

### Property Editing
1. Select single node or multiple nodes
2. Properties panel adapts to node type
3. Changes save automatically

## 🚀 Performance Optimizations

- **Memoized Components**: React.memo prevents unnecessary re-renders
- **Event Delegation**: Efficient keyboard event handling
- **Optimistic Updates**: UI updates immediately, persistence happens async
- **Bundle Splitting**: Modular imports for better code splitting

## 📚 Documentation Standards

All files include comprehensive JSDoc documentation with:
- File-level overviews with `@fileoverview`
- Function/class documentation with parameters and return types
- Usage examples and common patterns
- Inline comments for complex logic
- Architecture explanations and design decisions

This documentation follows modern JavaScript documentation standards and provides IntelliSense support in compatible editors.