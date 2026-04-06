# Agent Smith - AI Chat PCF Component

An advanced Power Component Framework (PCF) component for Dynamics 365 and Power Pages featuring:

- **AI-Powered Chat Interface**: Multiline text input with message feed for conversations
- **Sentiment Analysis Gauge**: Visual indicator (0-100) showing conversation sentiment from green (positive) to red (negative)
- **Perspective Badges**: Interactive badge system to select conversation perspectives/contexts
- **Responsive Design**: Optimized for various screen sizes

## Architecture

The component is split into 4 main parts:

### Left Side - Chat Panel (50%)
- Text input area for user messages
- Message feed displaying user and bot responses
- Real-time sentiment feedback
- Typing indicators

### Right Side (50%)
- **Top Section**: Sentiment Gauge
  - Visual gauge from 0-100 on a semicircular scale
  - Color gradient: Green (positive) → Yellow (neutral) → Red (negative)
  - Description text explaining current sentiment
  
- **Bottom Section**: Badge Selector
  - Two subsections: Selected and Available perspectives
  - Drag-and-drop capable (future enhancement)
  - Influences chat tone and sentiment calculation

## Perspectives (Badges)

The component includes 6 default perspectives:
- **Erfaring** (Experience) - Blue
- **Kreativ** (Creative) - Red
- **Analytisk** (Analytical) - Green
- **Fokusert** (Focused) - Orange
- **Reflektiv** (Reflective) - Purple
- **Praktisk** (Practical) - Teal

Perspectives can be selected to influence the AI's response style and affect sentiment calculations.

## Installation

### Prerequisites
- Node.js 16+
- npm or yarn
- Power Apps CLI (for PCF deployment)

### Setup

```bash
# Install dependencies
npm install

# Build for development
npm run dev

# Build for production
npm run build

# Start dev server
npm start
```

## File Structure

```
Smith/
├── src/
│   ├── components/
│   │   ├── Smith.tsx              # Main container component
│   │   ├── ChatPanel.tsx          # Chat interface
│   │   ├── SentimentGauge.tsx     # Sentiment visualization
│   │   └── BadgeSelector.tsx      # Badge management
│   ├── styles/
│   │   ├── Smith.css              # Main layout
│   │   ├── ChatPanel.css          # Chat styling
│   │   ├── SentimentGauge.css     # Gauge styling
│   │   └── BadgeSelector.css      # Badge styling
│   └── index.tsx                  # Entry point
├── ControlManifest.Input.xml      # PCF manifest
├── webpack.config.js              # Webpack configuration
├── tsconfig.json                  # TypeScript configuration
└── package.json                   # Dependencies
```

## Features

### Chat Panel
- Multiline text input (Ctrl+Enter to send)
- Message history with timestamps
- User and bot message distinction
- Loading indicators
- Auto-scroll to latest message

### Sentiment Gauge
- Semicircular gauge visualization
- Real-time value updates (0-100)
- Color-coded sentiment levels
- Description text based on value range
- Responsive SVG rendering

### Badge Selector
- Interactive perspective selection
- Visual distinction between selected/available badges
- Add/remove badge functionality
- Color-coded badges (customizable)
- Responsive layout

## Sentiment Calculation

The component calculates sentiment based on:
1. **Message content**: Positive/negative keywords
2. **Selected badges**: Analytisk (+5) and Reflektiv (+10) boost sentiment
3. **Current sentiment**: Maintains momentum between messages

## Integration with Azure OpenAI

Future versions will integrate with Azure OpenAI for:
- Actual AI responses
- Better sentiment analysis via NLP
- Context-aware perspective handling
- Fine-tuned bot personality

## PCF Integration

### Properties
- `sentimentValue` (Whole.None): Current sentiment score (0-100)
- `selectedBadges` (Multiple): JSON string of selected badge IDs
- `chatHistory` (Multiple): JSON string of all messages

### Events
- On message sent
- On sentiment changed
- On badges updated

## Styling

The component uses a modern design with:
- Gradient backgrounds (purple theme for chat)
- Smooth animations and transitions
- Color-coded status indicators
- Responsive flexbox layouts
- Custom scrollbars

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development

### Adding a New Perspective

1. Add to `availableBadges` array in `Smith.tsx`
2. Update `calculateSentiment()` if needed
3. Optionally update CSS in `BadgeSelector.css`

### Customizing Colors

Colors are defined in component props and CSS:
- Primary gradient: #667eea → #764ba2
- Positive (green): #2ecc71
- Neutral (yellow): #f1c40f
- Negative (red): #e74c3c

## Known Limitations

- Sentiment analysis is rule-based (not ML-based)
- Bot responses are templated (not AI-generated yet)
- No message persistence across sessions
- Limited emoji support

## Future Enhancements

- [ ] Azure OpenAI integration
- [ ] Message persistence (Dataverse)
- [ ] Message search and filtering
- [ ] Drag-and-drop badge reordering
- [ ] Custom perspective management
- [ ] Multi-language support
- [ ] Accessibility improvements (ARIA labels)
- [ ] Unit and E2E tests
- [ ] Dark mode toggle

## License

MIT

## Support

For issues and questions, please open an issue in the GitHub repository.

---

**Created**: April 6, 2026
**Version**: 1.0.0
