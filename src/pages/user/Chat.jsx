import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { storage } from '../../utils/storage';
import { FaPaperPlane, FaUser } from 'react-icons/fa';
import './Chat.css';

const Chat = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);
  const currentUser = storage.getCurrentUser();

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'user') {
      navigate('/login');
      return;
    }
    loadMessages();
  }, [navigate, currentUser, location.pathname]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = () => {
    const allMessages = storage.getChatMessages();
    setMessages(allMessages);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now().toString(),
      sender: currentUser.name,
      senderEmail: currentUser.email,
      senderRole: 'user',
      content: newMessage,
      timestamp: new Date().toISOString()
    };

    storage.saveChatMessage(message);
    setNewMessage('');
    loadMessages();
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="chat-page">
      <Navbar userRole="user" />
      <div className="chat-container">
        <div className="chat-header">
          <h1>Chat with Admin</h1>
          <p>Ask questions or get help from administrators</p>
        </div>

        <div className="messages-container">
          {messages.length === 0 ? (
            <div className="empty-chat">
              <p>No messages yet. Start a conversation!</p>
            </div>
          ) : (
            messages.map((message) => {
              const isUser = message.senderRole === 'user' && message.senderEmail === currentUser.email;
              return (
                <div key={message.id} className={`message ${isUser ? 'user-message' : 'admin-message'}`}>
                  <div className="message-avatar">
                    <FaUser />
                  </div>
                  <div className="message-content">
                    <div className="message-header">
                      <span className="message-sender">{message.sender}</span>
                      <span className="message-time">{formatTime(message.timestamp)}</span>
                    </div>
                    <div className="message-text">{message.content}</div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        <form className="message-form" onSubmit={handleSendMessage}>
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="message-input"
          />
          <button type="submit" className="send-button">
            <FaPaperPlane />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;

