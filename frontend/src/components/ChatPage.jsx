import React, { useEffect, useRef, useState } from "react";
import ChatBubble from "../components/ChatBubble";
import MessageInput from "../components/MessageInput";
import { askBot } from "../lib/api";

export default function ChatPage(){
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hello! Ask me about Mutual Funds, AUM, Client List or Last 10 Transactions." }
  ]);
  const [value, setValue] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending]);

  const send = async () => {
    if (!value.trim()) return;
    const userMsg = { role: "user", text: value.trim() };
    setMessages(m => [...m, userMsg]);
    const txt = value.trim();
    setValue("");
    setSending(true);

    try {
      const res = await askBot(txt);
      const reply = res.data?.reply || "No answer.";
      setMessages(m => [...m, { role: "bot", text: reply }]);
    } catch (err) {
      setMessages(m => [...m, { role: "bot", text: "Server error. Try again.",err }]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="chat-shell">
      <div style={{marginBottom:8}} className="hint">Tip: Try "Get my AUM", "Client list", "Last 10 transactions"</div>
      <div className="messages" ref={scrollRef}>
        {messages.map((m, idx) => <ChatBubble key={idx} role={m.role} text={m.text} />)}
      </div>
      <MessageInput value={value} onChange={setValue} onSend={send} sending={sending} />
    </div>
  );
}
