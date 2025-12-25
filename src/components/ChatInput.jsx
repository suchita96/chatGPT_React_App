import React, { useState } from 'react';

const ChatInput = ({ onSendMessage, disabled = false }) => {
    const [inputValue, setInputValue] = useState('');

    const handleChange = (event) => {
        setInputValue(event.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (inputValue.trim()) {
            onSendMessage(inputValue);
            setInputValue('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="chat-input">
            <input
                type="text"
                value={inputValue}
                onChange={handleChange}
                placeholder="Type your message..."
                className="input-field"
                // disabled={disabled}
            />
                <button type="submit" className="send-button" disabled={disabled}>Send</button>
        </form>
    );
};

export default ChatInput;