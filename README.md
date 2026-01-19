# React Flow Editor

A powerful, interactive node-based flow editor built with React Flow v12+ and modern React patterns. Features a comprehensive node system for modeling complex workflows with real-time persistence and an intuitive dark theme interface.

## 📋 Table of Contents

- [🚀 Features](#-features)
  - [Core Functionality](#core-functionality)
  - [Advanced Features](#advanced-features)
  - [UI/UX](#uiux)
- [🛠️ Quick Start](#️-quick-start)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Available Scripts](#available-scripts)
- [📁 Project Structure](#-project-structure)
- [🎯 Usage Examples](#-usage-examples)
  - [Creating Nodes](#creating-nodes)
  - [Editing Properties](#editing-properties)
  - [Managing Flows](#managing-flows)
- [🏗️ Architecture](#️-architecture)
  - [Design Patterns](#design-patterns)
  - [Data Flow](#data-flow)
  - [Key Components](#key-components)
- [🔧 Development](#-development)
  - [Code Style](#code-style)
  - [Adding New Node Types](#adding-new-node-types)
  - [Customizing Themes](#customizing-themes)
- [📊 Performance](#-performance)
  - [Optimization Features](#optimization-features)
  - [Browser Support](#browser-support)
- [🤝 Contributing](#-contributing)
  - [Development Workflow](#development-workflow)
  - [Code Quality](#code-quality)
- [🔮 Future Enhancements](#-future-enhancements)
  - [Planned Features](#planned-features)
  - [Technical Roadmap](#technical-roadmap)
- [📄 License](#-license)
- [🙋‍♂️ Support](#️-support)

## 🚀 Features

### Core Functionality
- **Interactive Flow Editor**: Drag-and-drop interface with zoom, pan, and multi-selection
- **Multiple Node Types**: Action, Hypothesis, Status, and Testing Switch nodes
- **Dynamic Properties Panel**: Context-aware editing with target node resolution
- **Real-time Persistence**: Auto-save with localStorage and timestamp tracking
- **Node Palette**: Collapsible node creation palette with instant drag-and-drop
- **Toast Notifications**: User feedback system for all operations

### Advanced Features
- **Custom Hooks Architecture**: Separation of concerns with specialized hooks
- **Centralized Configuration**: Theme colors, dimensions, and timing in constants
- **Human-readable Timestamps**: "2 minutes ago" style formatting
- **Multi-node Operations**: Bulk selection, deletion, and manipulation
- **Comprehensive Documentation**: JSDoc comments throughout codebase

### UI/UX
- **Dark Theme**: Modern dark interface with consistent color scheme
- **Responsive Design**: Works on various screen sizes
- **Keyboard Shortcuts**: Delete key support for selected nodes
- **Visual Feedback**: Loading states, hover effects, and status indicators

## 🛠️ Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd React-Flow

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5173
```

### Available Scripts

```bash
npm run dev      # Development server with hot reload
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # ESLint code quality check
```

## 📁 Project Structure

```
src/
├── App.jsx                 # Main application component
├── main.jsx               # React entry point
├── App.css / index.css    # Global styles
│
├── constants/
│   └── AppConstants.js    # Centralized configuration
│
├── hooks/
│   ├── useFlowPersistence.js  # Persistence and save utilities
│   └── useFlowSelection.js    # Selection and keyboard handling
│
├── models/
│   ├── Enums.js          # Application enumerations
│   └── Models.js         # Data models and types
│
└── nodes/
    ├── components/
    │   ├── NodeComponent.jsx              # Base node renderer
    │   ├── NodePaletteComponent.jsx       # Node creation palette
    │   ├── NodePropertiesPanelComponent.jsx  # Dynamic properties editor
    │   └── ToastNotificationComponent.jsx    # Feedback notifications
    │
    ├── config/
    │   ├── NodeConfig.js          # Node configuration system
    │   ├── NodeFieldsConfig.js    # Field definitions per node type
    │   └── NodeType.js           # Node type definitions
    │
    └── models/
        ├── NodeFactory.js          # Node creation factory
        ├── NodeModel.js           # Base node model
        ├── ActionNodeModel.js     # Action node implementation
        ├── HypothesisNodeModel.js # Hypothesis node implementation
        ├── StatusNodeModel.js     # Status node implementation
        └── TestingSwitchNodeModel.js  # Testing switch node
```

## 🎯 Usage Examples

### Creating Nodes
1. **From Palette**: Click any node type in the left palette
2. **Drag & Drop**: Drag from palette directly onto canvas
3. **Programmatic**: Use the NodeFactory for custom creation

### Editing Properties
1. **Select Node**: Click on any node to open properties panel
2. **Edit Fields**: Use the dynamic form fields on the right
3. **Auto-save**: Changes are saved automatically with timestamps

### Managing Flows
- **Multi-select**: Hold Ctrl/Cmd and click multiple nodes
- **Delete**: Select nodes and press Delete key
- **Save/Load**: Automatic persistence with visual feedback

## 🏗️ Architecture

### Design Patterns
- **Factory Pattern**: NodeFactory for consistent node creation
- **Hook Pattern**: Custom hooks for state management separation
- **Observer Pattern**: React Flow's built-in node/edge management
- **Configuration Pattern**: Centralized constants for maintainability

### Data Flow
```
User Action → Component → Hook → Persistence → UI Update
     ↓
Toast Notification ← State Update ← Storage
```

### Key Components

#### Custom Hooks
- `useFlowPersistence`: Handles save/load operations and timestamps
- `useFlowSelection`: Manages multi-selection and keyboard interactions

#### Node System
- **NodeFactory**: Creates nodes with proper initialization
- **NodeModels**: Define behavior and validation for each node type
- **NodeComponent**: Renders nodes with consistent styling
- **Properties Panel**: Dynamic form generation based on node type

## 🔧 Development

### Code Style
- ESLint configuration for consistent formatting
- JSDoc comments for comprehensive documentation
- Modern React patterns (hooks, functional components)
- Separation of concerns with custom hooks

### Adding New Node Types
1. Create model in `nodes/models/`
2. Add configuration in `nodes/config/NodeFieldsConfig.js`
3. Update NodeFactory and NodeType enum
4. Test with palette integration

### Customizing Themes
- Modify `constants/AppConstants.js` for colors
- Update CSS variables for consistent theming
- All UI components respect the centralized theme

## 📊 Performance

### Optimization Features
- **Memoized Callbacks**: Prevent unnecessary re-renders
- **Debounced Auto-save**: Reduces excessive storage operations
- **Lazy Loading**: Components loaded as needed
- **Efficient State Management**: Minimal re-renders with proper state design

### Browser Support
- Modern browsers with ES6+ support
- Tested on Chrome 90+, Firefox 88+, Safari 14+

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Make changes with proper documentation
4. Test thoroughly
5. Submit pull request with detailed description

### Code Quality
- Follow existing code patterns
- Add JSDoc comments for new functions
- Update README for new features
- Ensure ESLint passes

## 🔮 Future Enhancements

### Planned Features
- **Real-time Collaboration**: Multi-user editing with WebSocket support
- **Redis Integration**: Scalable storage with Django Channels
- **Export/Import**: JSON and image export capabilities
- **Undo/Redo**: History management for user actions
- **Custom Themes**: User-configurable color schemes

### Technical Roadmap
- TypeScript migration for better type safety
- Unit test coverage with Jest/React Testing Library
- Performance monitoring and optimization
- Accessibility improvements (WCAG compliance)


## 🙋‍♂️ Support

For questions, issues, or contributions, please [open an issue](https://github.com/your-repo/issues) or contact the development team.

---

**Built with React Flow v12+, Vite, and modern React patterns** 🚀
