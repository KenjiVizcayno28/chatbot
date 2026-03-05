import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Chatbot from '../components/Chatbot';
import './ChatbotScreen.css';

function ChatbotScreen() {
  const [conversationId] = useState(Date.now().toString());
  const navigate = useNavigate();

  return (
    <div className="chatbot-screen">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Home
      </button>
      <div className="chatbot-screen-container">
        <Chatbot conversationId={conversationId} />
      </div>
    </div>
  );
}

export default ChatbotScreen;
