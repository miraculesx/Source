# Deployment Guide: Smith PCF Component

This guide covers deploying the Smith PCF component to Dynamics 365 and Power Pages.

## Prerequisites

- Power Apps CLI (PAC) installed
- Power Apps Developer Account
- Access to a target environment
- Solution import permissions

## Build Process

### 1. Build the Component

```bash
# Install dependencies
npm install

# Build for production
npm run build

# Output will be in: dist/smith.bundle.js
```

### 2. Create PCF Distribution Package

The component is ready to use as-is. The bundle file at `dist/smith.bundle.js` contains all compiled code.

## Deployment Options

### Option 1: Power Apps Portals (Power Pages)

#### Step 1: Upload to Web Resources

1. Open your **Power Apps environment**
2. Navigate to **Developed → Web Resources**
3. Create or update a Web Resource:
   - **Name**: smith_component_bundle
   - **Type**: Script (JS)
   - **Upload File**: `dist/smith.bundle.js`
   - **Searchable**: Checked

#### Step 2: Add to Page

In Power Pages (Portal):

```html
<!-- Include React and ReactDOM -->
<script src="https://unpkg.com/react@19/umd/react.production.min.js"></script>
<script src="https://unpkg.com/react-dom@19/umd/react-dom.production.min.js"></script>

<!-- Include Smith component -->
<script src="../WebResources/smith_component_bundle"></script>

<!-- Mount component -->
<div id="smith-component"></div>

<script>
  document.addEventListener('DOMContentLoaded', function() {
    const element = document.getElementById('smith-component');
    window.SmithComponent.init(element, {
      parameters: {
        sentimentValue: 50
      },
      notifyOutputChanged: function() {
        console.log('Component changed');
      }
    });
  });
</script>
```

### Option 2: Model-driven Apps (Code Component)

#### Step 1: Prepare PAC CLI

```bash
# Authentication
pac auth create --url https://your-environment.crm.dynamics.com

# List environments
pac org list
```

#### Step 2: Create Control Project (one-time)

```bash
# Create PCF project
pac pcf init --namespace Smith --name Smith --template field

# This creates a structured PCF project
```

#### Step 3: Configure ControlManifest.Input.xml

```xml
<?xml version="1.0" encoding="utf-8" ?>
<manifest xmlns="http://schemas.microsoft.com/power-apps/2022/manifest">
  <control namespace="Smith.PCF" constructor="Smith" version="1.0.0.0" 
           display-name-key="Smith" description-key="AI Chat Component">
    
    <property name="sentimentValue" display-name-key="Sentiment Value" 
              of-type="Whole.None" usage="bound" />
    
    <resources>
      <code path="smith.bundle.js" type="js" />
      <css path="smith.css" type="css" />
    </resources>
  </control>
</manifest>
```

#### Step 4: Build and Package

```bash
# Build the PCF component
npm run build

# (If using pac pcf) - Create solution package
pac pcf push --publisher-prefix smith
```

#### Step 5: Import Solution

1. Open **Power Apps Admin Center**
2. Navigate to **Solutions**
3. Click **Import** and select the solution zip
4. Select **Import**

#### Step 6: Add to Form

1. Open your **Model-driven App**
2. Go to a **Form** in the app
3. In form designer:
   - Select the field where you want the component
   - Click **Edit component**
   - Select **Smith** component
   - Configure properties
   - **Save** and **Publish**

### Option 3: Azure Static Web Apps (Standalone)

#### Step 1: Create Azure Resources

```bash
# Create resource group
az group create --name smith-rg --location westeurope

# Create Static Web App
az staticwebapp create \
  --name smith-component \
  --resource-group smith-rg \
  --source https://github.com/your-user/smith \
  --branch main \
  --login-with-github
```

#### Step 2: Configure Build Settings

Create `staticwebapp.config.json`:

```json
{
  "routes": [
    {
      "route": "/*",
      "serve": "index.html",
      "statusCode": 200
    },
    {
      "route": "/dist/*",
      "serve": "/dist"
    }
  ],
  "responseOverrides": {
    "404": {
      "rewrite": "404.html"
    }
  },
  "globalHeaders": {
    "content-security-policy": "default-src 'self'; script-src 'self' 'unsafe-inline' unpkg.com"
  }
}
```

#### Step 3: Deploy

```bash
# Build
npm run build

# Deploy (with Azure CLI or GitHub Actions)
az staticwebapp deploy \
  --resource-group smith-rg \
  --name smith-component \
  --source-path dist/smith.bundle.js
```

#### Step 4: Reference in Power Pages

```html
<script src="https://smith-component.azurestaticapps.net/dist/smith.bundle.js"></script>
```

## Configuration

### Component Properties

When initializing, you can configure:

```typescript
interface PCFContextValue {
  parameters?: {
    sentimentValue?: number;      // Initial sentiment (0-100)
    selectedBadges?: string[];    // Initial selected badges
    chatHistory?: Message[];      // Message history
  };
  notifyOutputChanged?: () => void;
}
```

### Environment Variables

For Azure OpenAI integration, set these in your environment (web app, Power Pages, etc):

```bash
# .env or environment settings
REACT_APP_AZURE_OPENAI_KEY=your-key
REACT_APP_AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com
REACT_APP_AZURE_OPENAI_DEPLOYMENT=gpt-35-turbo
```

## Testing

### Local Testing

```bash
# Serve locally
npm start

# Open test.html in browser
# http://localhost:8080/test.html
```

### Testing in Dynamics

1. Add component to test form
2. Open form in browser
3. Check console for errors (F12)
4. Test all interactions:
   - Message sending
   - Sentiment updates
   - Badge selection

## Troubleshooting

### "Component Not Loading"

1. Check console for JavaScript errors (F12)
2. Verify bundle path is correct
3. Ensure React/ReactDOM are loaded
4. Check CORS settings if cross-origin

### "Sentiment Not Updating"

1. Verify `notifyOutputChanged` is called
2. Check property binding in form
3. Monitor network requests (if using OpenAI)

### "Styling Issues"

1. Verify CSS is included in bundle
2. Check CSS doesn't conflict with app theme
3. Test in isolation (standalone page)

### "Azure OpenAI Integration Failing"

1. Check API key is valid
2. Verify endpoint URL
3. Check CORS settings in Azure
4. Review Azure OpenAI firewall rules

## Performance Optimization

### 1. Lazy Loading

```typescript
const ChatPanel = React.lazy(() => import('./ChatPanel'));
```

### 2. Memoization

```typescript
const Smith = React.memo(SmithComponent);
```

### 3. Code Splitting

```bash
npm install --save-dev webpack-bundle-analyzer
```

### 4. CDN Delivery

Host bundle on CDN for faster delivery:

```html
<script src="https://cdn.example.com/smith.bundle.js"></script>
```

## Security

### Content Security Policy

In Power Pages Web Templates:

```html
<meta http-equiv="Content-Security-Policy" 
      content="script-src 'self' 'unsafe-inline' unpkg.com; ...">
```

### API Security

- Never expose API keys in client-side code
- Use backend proxy for Azure OpenAI calls
- Implement rate limiting
- Validate/sanitize user input

## Version Updates

### Updating the Component

```bash
# Update source code
# Update version in package.json

# Rebuild
npm run build

# Update web resource or redeploy package
```

### Rollback

```bash
# Restore previous bundle
git checkout <commit-hash> dist/smith.bundle.js

# Re-upload to environment
```

## Support Resources

- [Power Component Framework Documentation](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview)
- [Model-driven App Component Deployment](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/implementing-controls-using-typescript)
- [Power Pages Web Templates](https://learn.microsoft.com/en-us/power-pages/web-templates/)

---

**Last Updated**: April 6, 2026
