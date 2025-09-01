export default function MessageInput({ value, onChange, onSend, sending }) {
  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSend();
    }
  };
  return (
    <div className="input-row">
      <div className="input-box">
        <textarea
          rows={1}
          placeholder="Ask anything — e.g., Get my AUM, Show client list, What is SIP?"
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={handleKey}
        />
      </div>
      <button className="btn-send" onClick={onSend} disabled={sending}>
        {sending ? "..." : "Send"}
      </button>
    </div>
  );
}
