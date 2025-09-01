import React from "react";

export default function ChatBubble({ role="bot", text }) {
  const cls = role === "user" ? "bubble user" : "bubble bot";
  return <div className={cls}>{text}</div>;
}
