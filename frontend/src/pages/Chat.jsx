import React from 'react';
import ChatBox from '../components/ChatBox';
import '../styles/Chat.css';

const Chat = () => {
  return (
    <div className="chat-page">
      <div className="chat-container">
        <div className="chat-intro">
          <h1>Medical Discharge Assistant</h1>
          <p>Upload your discharge summary or ask questions about medical terms, medications, or follow-up care instructions.</p>
          <div className="tips">
            <strong>💡 Tips for better results:</strong>
            <ul>
              <li>Be specific about which part of your discharge summary you're confused about</li>
              <li>Ask about medication dosages, side effects, or timing</li>
              <li>Request explanations of medical procedures or terms</li>
              <li>Ask about follow-up appointment requirements</li>
            </ul>
          </div>
        </div>
        <ChatBox />
      </div>
    </div>
  );
};

export default Chat;