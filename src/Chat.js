import React, {useState, useEffect, useRef} from 'react';
import './Chat.css';

export default function Chat({externalMessage}) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const apiKey = process.env.REACT_APP_OPENAI_API_KEY || process.env.OPENAI_API_KEY;
  const scrollRef = useRef(null);

  useEffect(() => {
    if (externalMessage) send(externalMessage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalMessage]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  async function send(text) {
    if (!text) return;
    const userMsg = {role: 'user', content: text};
    setMessages(m => [...m, {from: 'user', text}]);
    setLoading(true);

    try {
      if (!apiKey) throw new Error('OpenAI API key not found. Set REACT_APP_OPENAI_API_KEY in .env');

      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [userMsg],
          max_tokens: 500,
        }),
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || 'OpenAI API error');
      }

      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content?.trim() || 'No response';
      setMessages(m => [...m, {from: 'assistant', text: reply}]);
    } catch (err) {
      setMessages(m => [...m, {from: 'system', text: `Error: ${err.message}`}]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chat-card">
      <div ref={scrollRef} className="messages">
        {messages.length === 0 && <div className="empty">No messages yet — start the conversation.</div>}
        {messages.map((m, i) => (
          <div key={i} className={`message ${m.from}`}>
            <div className="meta">{m.from}</div>
            <div style={{whiteSpace: 'pre-wrap'}}>{m.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
