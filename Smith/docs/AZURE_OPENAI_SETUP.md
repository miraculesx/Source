# Azure OpenAI Integration Guide

This guide explains how to integrate Azure OpenAI with the Smith PCF component for intelligent bot responses and sentiment analysis.

## Prerequisites

- Azure subscription with Azure OpenAI access
- Deployed GPT-3.5-turbo or GPT-4 model
- API keys and endpoint ready

## Setup Steps

### 1. Create Azure OpenAI Resource

```bash
# Create resource group
az group create --name smith-rg --location westeurope

# Create Azure OpenAI resource
az cognitiveservices account create \
  --resource-group smith-rg \
  --name smith-openai \
  --location westeurope \
  --kind OpenAI \
  --sku s0
```

### 2. Deploy a Model

```bash
# Deploy GPT-3.5-turbo
az cognitiveservices account deployment create \
  --resource-group smith-rg \
  --name smith-openai \
  --deployment-id gpt-35-turbo \
  --model-name gpt-3.5-turbo \
  --model-version 0125 \
  --sku Standard \
  --capacity 1
```

### 3. Get API Key and Endpoint

```bash
# Get API key
az cognitiveservices account keys list \
  --resource-group smith-rg \
  --name smith-openai

# Get endpoint
az cognitiveservices account show \
  --resource-group smith-rg \
  --name smith-openai \
  --query properties.endpoint
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
REACT_APP_AZURE_OPENAI_KEY=your-api-key-here
REACT_APP_AZURE_OPENAI_ENDPOINT=https://your-resource.openai.azure.com/
REACT_APP_AZURE_OPENAI_DEPLOYMENT=gpt-35-turbo
```

### 5. Initialize Service in Component

In `Smith.tsx`:

```typescript
import { initializeOpenAIService } from '../services/AzureOpenAIService';

// Initialize at component mount
useEffect(() => {
  if (!openAIService) {
    initializeOpenAIService({
      apiKey: process.env.REACT_APP_AZURE_OPENAI_KEY!,
      endpoint: process.env.REACT_APP_AZURE_OPENAI_ENDPOINT!,
      deploymentName: process.env.REACT_APP_AZURE_OPENAI_DEPLOYMENT!
    });
  }
}, []);
```

## Usage Examples

### Generate Response with Context

```typescript
import { openAIService } from '../services/AzureOpenAIService';

const response = await openAIService!.generateResponse(
  [
    { role: 'user', content: 'How do I optimize my code?' }
  ],
  ['badge3', 'badge6'], // Analytisk, Praktisk
  0.7 // Temperature
);

console.log(response.text); // Generated response
console.log(response.sentiment); // 0-100 sentiment score
```

### Analyze Sentiment

```typescript
const sentiment = await openAIService!.analyzeSentiment(
  'This is a great idea! I love the creativity.'
);
console.log(sentiment); // e.g., 85 (positive)
```

### Suggest Relevant Badges

```typescript
const suggestedBadges = await openAIService!.suggestBadges(
  'I need help analyzing sales data and finding trends'
);
console.log(suggestedBadges); // ['badge3', 'badge6']
```

## Error Handling

The service includes error handling and will return default values on failure:

- `generateResponse()`: Returns error logs in console, check network/API key
- `analyzeSentiment()`: Returns sentiment score of 50 (neutral) if analysis fails
- `suggestBadges()`: Returns empty array if suggestions fail

## Cost Optimization

### Rate Limiting

```typescript
const limiter = new RateLimiter({
  tokensPerInterval: 100,
  interval: 'second'
});

await limiter.removeTokens(1);
await openAIService!.generateResponse(messages, badges);
```

### Token Estimation

```typescript
function estimateTokens(text: string): number {
  // Rough estimate: 1 token ≈ 4 characters
  return Math.ceil(text.length / 4);
}
```

### Batching Requests

For sentiment analysis of multiple messages:

```typescript
const sentiments = await Promise.all(
  messages.map(msg => openAIService!.analyzeSentiment(msg.text))
);
```

## Security Best Practices

1. **Never commit API keys**: Use environment variables
2. **Server-side API calls**: Move sensitive operations to backend
3. **CORS configuration**: Configure Azure OpenAI CORS if needed
4. **Rate limiting**: Implement to prevent abuse
5. **User throttling**: Limit requests per user

## Production Deployment

### 1. Move API Calls to Backend

Create a backend service in your Dynamics extension:

```csharp
[HttpPost]
public async Task<IActionResult> ChatCompletion([FromBody] ChatRequest request)
{
    var client = new OpenAIClient(apiKey);
    var response = await client.GetChatCompletionAsync(request.Messages);
    return Ok(response);
}
```

### 2. Configure Azure OpenAI Firewall

```bash
az cognitiveservices account network-rule add \
  --resource-group smith-rg \
  --name smith-openai \
  --ip-address 203.0.113.0/24
```

### 3. Enable Managed Identity (if in Azure)

```bash
# Create managed identity
az identity create --resource-group smith-rg --name smith-identity

# Assign role
az cosmosdb sql role assignment create \
  --resource-group smith-rg \
  --account-name smith-openai \
  --role-definition-id "00000000-0000-0000-0000-000000000001" \
  --principal-id <identity-principal-id>
```

## Monitoring and Logging

### Azure Monitor Integration

```typescript
import { ApplicationInsights } from '@microsoft/applicationinsights-web';

const appInsights = new ApplicationInsights({
  config: {
    instrumentationKey: process.env.REACT_APP_APPINSIGHTS_KEY
  }
});

// Track API calls
appInsights.trackEvent({
  name: 'AzureOpenAI.GenerateResponse',
  properties: {
    badges: selectedBadges.join(','),
    messageLength: userMessage.length
  }
});
```

## Troubleshooting

### "401 Unauthorized"
- Check API key is correct
- Verify endpoint URL matches your resource
- Ensure API key hasn't expired

### "429 Too Many Requests"
- Implement rate limiting
- Increase API quota in Azure
- Use token-based rate limiting

### "404 Deployment Not Found"
- Verify deployment name matches Azure
- Check deployment is in same region as resource
- Confirm deployment is active (not deleted)

### High Latency
- Consider using batch processing
- Implement request caching
- Use GPT-3.5-turbo (faster than GPT-4)
- Check network connectivity

## API Reference

See `src/services/AzureOpenAIService.ts` for complete API documentation.

### Configuration

```typescript
interface AzureOpenAIConfig {
  apiKey: string;           // Azure OpenAI API key
  endpoint: string;         // Resource endpoint URL
  deploymentName: string;   // Deployment ID in Azure
}
```

### Messages Format

```typescript
interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}
```

### Response Format

```typescript
interface AzureOpenAIResponse {
  text: string;       // Generated response text
  sentiment?: number; // Sentiment score 0-100
}
```

## Additional Resources

- [Azure OpenAI Service Documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/)
- [Azure OpenAI API Reference](https://learn.microsoft.com/en-us/azure/ai-services/openai/reference)
- [Quickstart: Get started with Azure OpenAI Service](https://learn.microsoft.com/en-us/azure/ai-services/openai/quickstart)
- [Best practices for Azure OpenAI Service](https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/best-practices)

---

**Last Updated**: April 6, 2026
