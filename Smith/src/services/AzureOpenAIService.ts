import axios, { AxiosInstance } from 'axios';

export interface AzureOpenAIConfig {
  apiKey: string;
  endpoint: string;
  deploymentName: string;
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface AzureOpenAIResponse {
  text: string;
  sentiment?: number;
}

/**
 * Azure OpenAI Service Integration
 * 
 * This service handles communication with Azure OpenAI for generating
 * contextual bot responses and analyzing sentiment from user messages.
 * 
 * Usage:
 * ```
 * const config: AzureOpenAIConfig = {
 *   apiKey: process.env.REACT_APP_AZURE_OPENAI_KEY,
 *   endpoint: process.env.REACT_APP_AZURE_OPENAI_ENDPOINT,
 *   deploymentName: 'gpt-35-turbo' // or your deployment name
 * };
 * 
 * const service = new AzureOpenAIService(config);
 * const response = await service.generateResponse(messages, selectedBadges);
 * ```
 */
export class AzureOpenAIService {
  private client: AxiosInstance;
  private config: AzureOpenAIConfig;
  private model: string;

  constructor(config: AzureOpenAIConfig, model: string = 'gpt-35-turbo') {
    this.config = config;
    this.model = model;

    // Initialize Axios with Azure OpenAI configuration
    this.client = axios.create({
      baseURL: `${config.endpoint}/openai/deployments/${config.deploymentName}`,
      headers: {
        'api-key': config.apiKey,
        'Content-Type': 'application/json'
      }
    });
  }

  /**
   * Generate a response from the AI model
   * @param messages - Chat message history
   * @param selectedBadges - Selected perspective badges
   * @param temperature - Creativity level (0-1)
   * @returns Generated response text
   */
  async generateResponse(
    messages: ChatMessage[],
    selectedBadges: string[] = [],
    temperature: number = 0.7
  ): Promise<AzureOpenAIResponse> {
    try {
      // Build system prompt with selected perspectives
      const systemPrompt = this.buildSystemPrompt(selectedBadges);

      const response = await this.client.post('/chat/completions?api-version=2024-08-01-preview', {
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages
        ],
        temperature,
        max_tokens: 500,
        top_p: 0.95,
        stop: null
      });

      const text = response.data.choices[0]?.message?.content || '';
      const sentiment = await this.analyzeSentiment(text);

      return {
        text,
        sentiment
      };
    } catch (error) {
      console.error('Error generating response from Azure OpenAI:', error);
      throw error;
    }
  }

  /**
   * Analyze sentiment of text
   * @param text - Text to analyze
   * @returns Sentiment score (0-100)
   */
  async analyzeSentiment(text: string): Promise<number> {
    try {
      const messages: ChatMessage[] = [
        {
          role: 'system',
          content: `You are a sentiment analyzer. Analyze the sentiment of the following text and respond with ONLY a number between 0 and 100, where 0 is very negative and 100 is very positive. Do not include any other text in your response.`
        },
        {
          role: 'user',
          content: text
        }
      ];

      const response = await this.client.post('/chat/completions?api-version=2024-08-01-preview', {
        messages,
        temperature: 0,
        max_tokens: 10
      });

      const scoreText = response.data.choices[0]?.message?.content?.trim() || '50';
      const score = Math.min(100, Math.max(0, parseInt(scoreText, 10)));

      return isNaN(score) ? 50 : score;
    } catch (error) {
      console.error('Error analyzing sentiment:', error);
      // Return neutral sentiment on error
      return 50;
    }
  }

  /**
   * Build system prompt based on selected perspectives
   * @param badges - Selected badge IDs
   * @returns System prompt
   */
  private buildSystemPrompt(badges: string[]): string {
    let prompt = `You are a helpful assistant named Agent Smith. You are having a conversation with a user.`;

    // Add perspective instructions based on selected badges
    const badgeInstructions: Record<string, string> = {
      'badge1': 'Draw on your extensive experience and knowledge to provide informed responses.',
      'badge2': 'Think creatively and offer innovative perspectives on topics.',
      'badge3': 'Provide analytical, data-driven insights and logical reasoning.',
      'badge4': 'Stay focused on the core issue and provide concise, targeted responses.',
      'badge5': 'Encourage reflection and deeper thinking about the subject matter.',
      'badge6': 'Offer practical, actionable advice that can be implemented immediately.'
    };

    if (badges.length > 0) {
      prompt += `\n\nYou are currently operating with these perspectives:`;
      badges.forEach(badge => {
        if (badgeInstructions[badge]) {
          prompt += `\n- ${badgeInstructions[badge]}`;
        }
      });
    }

    prompt += `\n\nRespond naturally and conversationally. Keep responses concise but informative.`;

    return prompt;
  }

  /**
   * Extract keywords from text for badge relevance
   * @param text - Text to analyze
   * @returns Array of relevant badge IDs
   */
  async suggestBadges(text: string): Promise<string[]> {
    try {
      const response = await this.client.post('/chat/completions?api-version=2024-08-01-preview', {
        messages: [
          {
            role: 'system',
            content: `You are a badge suggestion system. Given user text, suggest which of these perspectives would be most relevant:
            - badge1: Erfaring (Experience) - Use when reference is made to past experience or expertise
            - badge2: Kreativ (Creative) - Use when brainstorming or creative ideas are needed
            - badge3: Analytisk (Analytical) - Use when data or detailed analysis is needed
            - badge4: Fokusert (Focused) - Use when a specific, narrow problem needs solving
            - badge5: Reflektiv (Reflective) - Use when self-reflection or deeper thinking is helpful
            - badge6: Praktisk (Practical) - Use when practical solutions are needed
            
            Respond with ONLY a comma-separated list of badge IDs, like: badge1,badge3,badge5`
          },
          {
            role: 'user',
            content: `Suggest relevant badges for this: "${text}"`
          }
        ],
        temperature: 0,
        max_tokens: 50
      });

      const suggestions = response.data.choices[0]?.message?.content?.trim() || '';
      return suggestions.split(',').filter((b: string) => b.match(/^badge\d+$/));
    } catch (error) {
      console.error('Error suggesting badges:', error);
      return [];
    }
  }
}

// Export a singleton instance (can be initialized elsewhere)
export let openAIService: AzureOpenAIService | null = null;

export function initializeOpenAIService(config: AzureOpenAIConfig): AzureOpenAIService {
  openAIService = new AzureOpenAIService(config);
  return openAIService;
}
