import { useState } from "react";

function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim() === "") return;
    onSend(text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex gap-2 p-2 border-t border-gray-300">
      <textarea
        className="flex-1 border border-gray-300 rounded p-2"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button
        className="px-4 bg-blue-500 text-white rounded"
        onClick={handleSubmit}
      >
        送信
      </button>
    </div>
  );
}

export default MessageInput;
