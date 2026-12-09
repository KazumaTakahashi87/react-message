function MessageWindow({ messages }) {
  return (
    <div>
      {messages.map((message) => (
        <p key={message.id}>{message.content}</p>
      ))}
    </div>
  );
}
export default MessageWindow;
