# Agent Smith - AI Chat PCF Component

> An advanced Power Component Framework component featuring AI-powered chat, real-time sentiment analysis, and perspective-based context management for Dynamics 365 and Power Pages.

## 🎯 Quick Start

```bash
# Clone or navigate to project
cd Smith

# Install dependencies
npm install

# Build
npm run build

# Local development
npm run dev

# Test locally
npm start
```

Visit [test.html](../test.html) to see the component in action.

## 📁 Documentation

### Getting Started
1. **[Setup Guide](./SETUP.md)** - Initial project setup and configuration
2. **[Architecture Overview](./ARCHITECTURE.md)** - Component design and structure
3. **[API Reference](./API_REFERENCE.md)** - Complete API documentation

### Integration
1. **[Azure OpenAI Setup](./AZURE_OPENAI_SETUP.md)** - Configure AI-powered responses
2. **[Deployment Guide](./DEPLOYMENT.md)** - Deploy to Dynamics, Power Pages, or Azure
3. **[Power Pages Integration](./POWER_PAGES.md)** - Specific Power Pages instructions

### Development
1. **[Component Development](./DEVELOPMENT.md)** - Extending and customizing
2. **[Styling Guide](./STYLING.md)** - CSS and theming customization
3. **[Testing Guide](./TESTING.md)** - Unit and integration testing

### Operations
1. **[Troubleshooting](./TROUBLESHOOTING.md)** - Common issues and solutions
2. **[Performance Tuning](./PERFORMANCE.md)** - Optimization techniques
3. **[Security Guide](./SECURITY.md)** - Security best practices

## 🏗️ Architecture

 The component is organized into 4 main sections:

```
┌─────────────────────────────────────┐
│         Smith Component             │
├──────────────────┬──────────────────┤
│                  │                  │
│   Chat Panel     │   Gauge & Badges │
│   (50%)          │   (50%)          │
│                  │                  │
│  • Messages      │  (Top)           │
│  • Input Box     │  • Sentiment     │
│  • Feed          │    Gauge 0-100   │
│                  │                  │
│                  │  (Bottom)        │
│                  │  • Badges Sel.   │
│                  │  • Available     │
│                  │    Badges        │
│                  │                  │
└──────────────────┴──────────────────┘
```

## 🎨 Features

### Chat Interface
- ✅ Real-time message input/output
- ✅ Message history with timestamps
- ✅ User and bot message distinction
- ✅ Loading indicators
- ✅ Auto-scroll to latest message

### Sentiment Gauge
- ✅ Semicircular gauge visualization (0-100)
- ✅ Color gradient: Green (positive) → Yellow (neutral) → Red (negative)
- ✅ Real-time updates based on conversation
- ✅ Descriptive text commentary

### Perspective Badges
- ✅ 6 pre-configured perspectives
- ✅ Add/remove badges dynamically
- ✅ Influence AI response style
- ✅ Affect sentiment calculations

### AI Integration (Optional)
- ✅ Azure OpenAI support
- ✅ Context-aware responses
- ✅ Sentiment analysis
- ✅ Perspective-based personality

## 🚀 Perspectives (Badges)

| Badge | Name | Color | Use Case |
|-------|------|-------|----------|
| 1 | **Erfaring** (Experience) | Blue | Leverage past knowledge |
| 2 | **Kreativ** (Creative) | Red | Innovative solutions |
| 3 | **Analytisk** (Analytical) | Green | Data-driven insights |
| 4 | **Fokusert** (Focused) | Orange | Specific problem solving |
| 5 | **Reflektiv** (Reflective) | Purple | Deeper thinking |
| 6 | **Praktisk** (Practical) | Teal | Actionable advice |

## 📦 Installation

### Prerequisites
- Node.js 16+
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Build component
npm run build

# Outputs to: dist/smith.bundle.js
```

### Deployment

Choose your deployment target:

- **Power Pages**: [Power Pages Integration](./POWER_PAGES.md)
- **Model-driven Apps**: [Deployment Guide](./DEPLOYMENT.md)
- **Azure Static Apps**: [Deployment Guide](./DEPLOYMENT.md)

## 🎓 Usage Examples

### Basic Initialization

```typescript
import Smith from './components/Smith';

<Smith />
```

### With PCF Context

```typescript
<Smith context={pcfContext} />
```

### With Azure OpenAI

See [Azure OpenAI Setup](./AZURE_OPENAI_SETUP.md)

## 🔧 Development

### Project Structure

```
Smith/
├── src/
│   ├── components/          # React components
│   │   ├── Smith.tsx        # Main container
│   │   ├── ChatPanel.tsx    # Chat UI
│   │   ├── SentimentGauge.tsx # Gauge component
│   │   └── BadgeSelector.tsx  # Badge management
│   ├── services/            # Business logic
│   │   └── AzureOpenAIService.ts
│   ├── styles/              # CSS modules
│   │   ├── Smith.css
│   │   ├── ChatPanel.css
│   │   ├── SentimentGauge.css
│   │   └── BadgeSelector.css
│   ├── index.tsx            # Entry point
│   └── styles.d.ts          # Type definitions
├── docs/                    # Documentation
├── ControlManifest.Input.xml # PCF manifest
├── webpack.config.js        # Build config
├── tsconfig.json            # TypeScript config
├── package.json             # Dependencies
└── test.html                # Local testing
```

### Available Scripts

```bash
npm run build      # Production build
npm run dev        # Development build with watch
npm start          # Start dev server
npm run lint       # Run linter (placeholder)
npm test           # Run tests (placeholder)
```

## 🎨 Customization

### Styling

Components use CSS modules. Edit files in `src/styles/`:

- `Smith.css` - Layout and overall styling
- `ChatPanel.css` - Chat interface styling
- `SentimentGauge.css` - Gauge visualization
- `BadgeSelector.css` - Badge styling

### Adding New Badges

1. Add to `availableBadges` in `Smith.tsx`
2. Update `calculateSentiment()` if needed
3. Customize color in badge definition

### Customizing Colors

Main colors are defined in gradient styles:
- Primary: `#667eea` → `#764ba2` (purple)
- Positive: `#2ecc71` (green)
- Negative: `#e74c3c` (red)

## 🧪 Testing

### Local Testing

```bash
npm start
# Then navigate to http://localhost:8080/test.html
```

### Component Testing

See [Testing Guide](./TESTING.md) for:
- Unit testing with Jest
- Integration testing
- Visual regression testing

## 📊 Performance

### Bundle Size

Current bundle size:

```
smith.bundle.js: ~217 KB (minified)
```

### Optimization Tips

1. **Lazy loading** - Load components on demand
2. **Code splitting** - Split large bundles
3. **Memoization** - Use React.memo()
4. **CDN delivery** - Host on CDN for faster delivery

See [Performance Tuning](./PERFORMANCE.md) for more.

## 🔒 Security

### Best Practices

- ✅ Never commit API keys
- ✅ Use environment variables
- ✅ Implement rate limiting
- ✅ Validate user input
- ✅ Use CORS restrictions

See [Security Guide](./SECURITY.md) for detailed recommendations.

## 🐛 Troubleshooting

Common issues and solutions:

| Issue | Solution |
|-------|----------|
| Component not loading | Check console, verify React loaded |
| Sentiment not updating | Check binding, verify notifyOutputChanged |
| Azure OpenAI errors | Check API key, endpoint, deployment name |
| CSS conflicts | Use CSS scoping or Shadow DOM |

See [Troubleshooting Guide](./TROUBLESHOOTING.md) for complete list.

## 🔄 versioning

Current Version: **1.0.0**

### Release History

- **1.0.0** (April 6, 2026) - Initial release
  - Core chat interface
  - Sentiment gauge
  - Badge system
  - Azure OpenAI integration ready

## 🗺️ Roadmap

### Version 1.1 (Q2 2026)
- [ ] Message search and filtering
- [ ] Message export (PDF, CSV)
- [ ] Multi-language support

### Version 1.2 (Q3 2026)
- [ ] Dark mode toggle
- [ ] Voice input/output
- [ ] Message persistence to Dataverse

### Version 2.0 (Q4 2026)
- [ ] Mobile app version
- [ ] Real-time collaboration
- [ ] Custom model support

## 🤝 Support

### Resources

- 📚 [Power Apps Documentation](https://learn.microsoft.com/en-us/power-apps/)
- 🎓 [PCF Learning Path](https://learn.microsoft.com/en-us/training/paths/power-apps-development/)
- 💬 [Power Apps Community Forums](https://go.microsoft.com/fwlink/?linkid=2097097)

### Issues

For bugs or feature requests, please open an issue with:
- Description of issue
- Steps to reproduce
- Expected behavior
- Current behavior
- Screenshots if applicable

## 📄 License

MIT License - See LICENSE file for details

## ✍️ Author

Created: April 6, 2026

---

**Last Updated**: April 6, 2026
