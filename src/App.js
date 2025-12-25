import React, {useState} from 'react';
import Header from './components/Header';
import ChatMessages from './components/ChatMessages';
import ChatInput from './components/ChatInput';
import { sendMessage } from './services/api';
import './styles/App.css';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSend(text) {
    if (!text) return;
    // add user message
    setMessages(m => [...m, {from: 'user', text}]);
    setLoading(true);
    try {
      const reply = await sendMessage(text);
      setMessages(m => [...m, {from: 'gpt', text: reply}]);
    } catch (err) {
      setMessages(m => [...m, {from: 'system', text: 'Error fetching response'}]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-container">
      <Header />
      <ChatMessages messages={messages} />
      <ChatInput onSendMessage={handleSend} disabled={loading} />
    </div>
  );
}
