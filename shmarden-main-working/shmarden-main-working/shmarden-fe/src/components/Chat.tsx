'use client';

import { useState } from 'react';
import { useChat } from '@/hooks/useChat';

interface ChatProps {
  parcelId: string;
}

export function Chat({ parcelId }: ChatProps) {
  const [input, setInput] = useState('');
  const { messages, isLoading, error, sendMessage } = useChat(parcelId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input);
      setInput('');
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-messages">
        {messages.length === 0 && (
          <p style={{ color: '#666', fontStyle: 'italic' }}>
            Ask me anything about this parcel!
          </p>
        )}
        {messages.map((message, index) => (
          <div key={index} className={`chat-message ${message.role}`}>
            {message.content}
          </div>
        ))}
        {isLoading && (
          <div className="chat-message assistant loading">Thinking...</div>
        )}
      </div>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit} className="chat-input-container">
        <input
          type="text"
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about this parcel..."
          disabled={isLoading}
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={isLoading || !input.trim()}
        >
          Send
        </button>
      </form>
    </div>
  );
}
