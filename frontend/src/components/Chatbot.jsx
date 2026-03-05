import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

function Chatbot({ conversationId }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Scroll to bottom when new messages appear
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    // Store the message text before clearing
    const messageText = inputValue;

    // Add user message to UI immediately
    const userMessage = { role: 'user', content: messageText };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setLoading(true);

    try {
      // Send message to backend
      const response = await fetch('http://localhost:8000/api/chat/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: messageText,
          conversation_id: conversationId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `Error: ${response.statusText}`);
      }

      const data = await response.json();
      const aiMessage = { role: 'assistant', content: data.response };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message}`,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatbot">
      <div className="chatbot-header">
        <h1>Programming Tutor AI</h1>
        <p className="chatbot-subtitle">
          Ask me anything about Python, Django, JavaScript, or React!
        </p>
      </div>

      <div className="chatbot-messages">
        {messages.length === 0 ? (
          <div className="chatbot-welcome">
            <h2>Welcome to Your Programming Tutor!</h2>
            <p>I'm here to help you learn Python, Django, JavaScript, and React.</p>
            <p>What would you like to learn today?</p>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div key={index} className={`chatbot-message ${msg.role}`}>
              <div className="chatbot-message-content">
                {msg.content}
              </div>
            </div>
          ))
        )}

        {loading && (
          <div className="chatbot-message assistant">
            <div className="chatbot-message-content">
              <p className="chatbot-typing">Thinking...</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={sendMessage} className="chatbot-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Ask your question here..."
          disabled={loading}
          className="chatbot-input"
        />
        <button type="submit" disabled={loading} className="chatbot-send-btn">
          {loading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
}

export default Chatbot;
