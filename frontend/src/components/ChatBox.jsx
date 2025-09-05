import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MessageBubble from './MessageBubble';
import Loader from './Loader';
import '../styles/ChatBox.css';

const ChatBox = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm your medical summary assistant. I can help you understand complex medical terms and procedures in your discharge documents. How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (inputValue.trim() === '' || isLoading) return;

    const storedUser = localStorage.getItem('user');
    const isAuthenticated = !!storedUser;
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Simulate API call to your fine-tuned LLaMA model
  try {
      const storedUser = localStorage.getItem('user');
      const userId = storedUser ? (JSON.parse(storedUser).id || null) : null;
      const response = await fetch('http://localhost:8000/chat/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(userId ? { 'X-User-Id': userId } : {})
        },
        body: JSON.stringify({
          message: inputValue,
          max_length: 512 // allow longer responses
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      const aiMessage = {
        id: Date.now() + 1,
        text: data.reply, // <-- Use the actual reply from the API
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error("Failed to fetch response:", error);
      const errorMessage = {
        id: Date.now() + 1,
        text: "Sorry, I'm having trouble connecting to the server. Please try again later.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      id: 1,
      text: "Chat cleared. How can I help you understand your medical discharge summary?",
      sender: 'ai',
      timestamp: new Date()
    }]);
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [inputValue]);

  return (
    <div className={`chatbox-container`}>
      <div className={`blur-target ${showLoginModal ? 'blurred' : ''}`}>
      <div className="chat-header">
        <h2>Medical Assistant</h2>
        <div className="model-status">
          <div className={`status-indicator ${isOnline ? 'online' : 'offline'}`}></div>
          <span>LLaMA 2 Medical Model {isOnline ? 'Online' : 'Offline'}</span>
        </div>
        <button onClick={clearChat} className="clear-btn">Clear Chat</button>
      </div>
      
      <div className="messages-container">
        {messages.map(message => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isLoading && <Loader />}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="input-container">
        <div className="input-wrapper">
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about your discharge summary, medication instructions, or follow-up care..."
            className="chat-input"
            rows="1"
          />
          <button 
            onClick={handleSendMessage} 
            disabled={isLoading || inputValue.trim() === ''}
            className="send-btn"
          >
            Send
          </button>
        </div>
      </div>
      </div>
      {showLoginModal && (
        <div className="modal-overlay" onClick={() => setShowLoginModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Login Required</h3>
              <button className="modal-close" onClick={() => setShowLoginModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>You need to be logged in to use the chatbot. Please log in to continue.</p>
            </div>
            <div className="modal-footer">
              <Link className="suggestion-btn" to="/login">Go to Login</Link>
              <button className="secondary-btn" onClick={() => setShowLoginModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatBox;