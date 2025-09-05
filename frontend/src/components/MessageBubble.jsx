import React, { useState } from 'react';
import '../styles/MessageBubble.css';

const MessageBubble = ({ message }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className={`message-bubble ${message.sender}`}>
      <div className="message-content">
        <div className="message-header">
          <span className="sender-name">
            {message.sender === 'ai' ? '🤖 MediChat AI' : '👤 You'}
          </span>
          <span className="timestamp">{formatTime(message.timestamp)}</span>
        </div>
        
        <div className="message-text">
          {message.text}
        </div>
        
        {message.sender === 'ai' && (
          <div className="message-actions">
            <button 
              onClick={copyToClipboard}
              className="copy-btn"
              title="Copy response"
            >
              {copied ? '✓ Copied' : '📋 Copy'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MessageBubble;