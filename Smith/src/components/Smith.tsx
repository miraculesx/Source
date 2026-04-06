import React, { useState, useCallback, useRef, useEffect } from 'react';
import ChatPanel from './ChatPanel';
import SentimentGauge from './SentimentGauge';
import BadgeSelector from './BadgeSelector';
import '../styles/Smith.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface Badge {
  id: string;
  label: string;
  color?: string;
}

interface SmithProps {
  context?: any;
}

const Smith: React.FC<SmithProps> = ({ context }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [sentiment, setSentiment] = useState<number>(50); // 0-100, grønt til rødt
  const [sentimentText, setSentimentText] = useState<string>('Nøytral');
  const [selectedBadges, setSelectedBadges] = useState<Badge[]>([]);
  const [nonRelevantBadges, setNonRelevantBadges] = useState<Badge[]>([]);
  const [availableBadges, setAvailableBadges] = useState<Badge[]>([
    { id: 'badge1', label: 'Erfaring', color: '#3498db' },
    { id: 'badge2', label: 'Kreativ', color: '#e74c3c' },
    { id: 'badge3', label: 'Analytisk', color: '#2ecc71' },
    { id: 'badge4', label: 'Fokusert', color: '#f39c12' },
    { id: 'badge5', label: 'Reflektiv', color: '#9b59b6' },
    { id: 'badge6', label: 'Praktisk', color: '#1abc9c' }
  ]);

  const chatPanelRef = useRef<HTMLDivElement>(null);

  // Scroll chat to bottom when new messages arrive
  useEffect(() => {
    if (chatPanelRef.current) {
      chatPanelRef.current.scrollTop = chatPanelRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = useCallback((text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `msg-${Date.now()}`,
      text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot response with sentiment change based on selected badges
    // In real app, this would call Azure OpenAI
    setTimeout(() => {
      const newSentiment = calculateSentiment(text, selectedBadges);
      setSentiment(newSentiment);
      updateSentimentText(newSentiment);

      const botMessage: Message = {
        id: `msg-${Date.now()}-bot`,
        text: generateBotResponse(text, selectedBadges, newSentiment),
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 800);
  }, [selectedBadges]);

  const handleAddBadge = useCallback((badge: Badge) => {
    setSelectedBadges(prev => prev.find(b => b.id === badge.id) ? prev : [...prev, badge]);
    setAvailableBadges(prev => prev.filter(b => b.id !== badge.id));
    setNonRelevantBadges(prev => prev.filter(b => b.id !== badge.id));
  }, []);

  const handleMarkBadgeNonRelevant = useCallback((badge: Badge) => {
    setNonRelevantBadges(prev => prev.find(b => b.id === badge.id) ? prev : [...prev, badge]);
    setAvailableBadges(prev => prev.filter(b => b.id !== badge.id));
    setSelectedBadges(prev => prev.filter(b => b.id !== badge.id));
  }, []);

  const handleRemoveBadge = useCallback((badge: Badge) => {
    setSelectedBadges(prev => prev.filter(b => b.id !== badge.id));
    setAvailableBadges(prev => [...prev, badge].sort((a, b) => a.label.localeCompare(b.label)));
  }, []);

  const handleMoveToSelected = useCallback((badge: Badge) => {
    setNonRelevantBadges(prev => prev.filter(b => b.id !== badge.id));
    setSelectedBadges(prev => prev.find(b => b.id === badge.id) ? prev : [...prev, badge]);
  }, []);

  const handleRemoveNonRelevantBadge = useCallback((badge: Badge) => {
    setNonRelevantBadges(prev => prev.filter(b => b.id !== badge.id));
    setAvailableBadges(prev => [...prev, badge].sort((a, b) => a.label.localeCompare(b.label)));
  }, []);

  const calculateSentiment = (text: string, badges: Badge[]): number => {
    let sentiment = 50;
    
    // Simple sentiment analysis
    const positive = ['bra', 'god', 'fantastisk', 'flott', 'deilig', 'awesome', 'love', 'great', 'excellent'];
    const negative = ['dårlig', 'trøtt', 'lei', 'frustrert', 'irritert', 'bad', 'hate', 'terrible', 'awful'];
    
    const lowerText = text.toLowerCase();
    const posCount = positive.filter(word => lowerText.includes(word)).length;
    const negCount = negative.filter(word => lowerText.includes(word)).length;
    
    sentiment += (posCount * 15) - (negCount * 15);
    
    // Adjust based on badges
    if (badges.find(b => b.id === 'badge3')) sentiment += 5; // Analytisk
    if (badges.find(b => b.id === 'badge5')) sentiment += 10; // Reflektiv
    
    return Math.max(0, Math.min(100, sentiment));
  };

  const updateSentimentText = (value: number) => {
    if (value < 25) setSentimentText('Negativ 😞');
    else if (value < 50) setSentimentText('Bekymret 😐');
    else if (value < 75) setSentimentText('Nøytral 😊');
    else setSentimentText('Positiv 😄');
  };

  const generateBotResponse = (userText: string, badges: Badge[], sentimentLevel: number): string => {
    const responses = [
      `Det er interessant at du sier det. Med dine valgte perspektiver (${badges.map(b => b.label).join(', ') || 'ingen'}) ser jeg...`,
      `Jeg oppfatter en ${sentimentLevel < 50 ? 'mer skeptisk' : 'positiv'} tone. La oss utforske dette videre...`,
      `Med fokus på ${badges.map(b => b.label).join(' og ') || 'det generelle perspektivet'}, kan vi se at...`,
      `Din tilnærming reflekterer ${sentimentLevel < 50 ? 'forsiktighet' : 'optimisme'}. Det er verdt å vurdere...`
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <div className="smith-container">
      <div className="smith-left">
        <ChatPanel 
          ref={chatPanelRef}
          messages={messages} 
          onSendMessage={handleSendMessage}
        />
      </div>
      <div className="smith-right">
        <div className="smith-right-top">
          <SentimentGauge 
            value={sentiment} 
            label={sentimentText}
          />
        </div>
        <div className="smith-right-bottom">
          <BadgeSelector
            selectedBadges={selectedBadges}
            nonRelevantBadges={nonRelevantBadges}
            availableBadges={availableBadges}
            onAddBadge={handleAddBadge}
            onMarkBadgeNonRelevant={handleMarkBadgeNonRelevant}
            onMoveToSelected={handleMoveToSelected}
            onRemoveBadge={handleRemoveBadge}
            onRemoveNonRelevantBadge={handleRemoveNonRelevantBadge}
          />
        </div>
      </div>
    </div>
  );
};

export default Smith;
