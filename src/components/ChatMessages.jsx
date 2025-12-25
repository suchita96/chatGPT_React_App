import React, {useEffect, useRef} from 'react';

const ChatMessages = ({ messages }) => {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current) {
            ref.current.scrollTop = ref.current.scrollHeight;
        }
    }, [messages]);

    return (
        <div className="messages" ref={ref}>
            {messages.length === 0 && <div className="message">No messages yet</div>}
            {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.from === 'user' ? 'user-message' : msg.from === 'gpt' ? 'gpt-message' : 'system-message'}`}>
                    <span>{msg.text}</span>
                </div>
            ))}
        </div>
    );
};

export default ChatMessages;