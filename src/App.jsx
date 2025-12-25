import React, { useState } from 'react';
import ChatInput from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import Header from './components/Header';
import { sendMessage } from './services/api';
import './styles/App.css';

const App = () => {
    const [messages, setMessages] = useState([]);

    const handleSendMessage = async (userMessage) => {
        const newMessages = [...messages, { text: userMessage, sender: 'user' }];
        setMessages(newMessages);

        const response = await sendMessage(userMessage);
        setMessages([...newMessages, { text: response, sender: 'chatgpt' }]);
    };

    return (
        <div className="app">
            <Header />
            <ChatMessages messages={messages} />
            <ChatInput onSendMessage={handleSendMessage} />
        </div>
    );
};

export default App;