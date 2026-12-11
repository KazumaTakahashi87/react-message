import MessageWindow from "./components/MessageWindow";
import { useState } from "react";
import { dummyChats, dummyMessages, currentUser } from "./data";
import ChatList from "./components/ChatList";
import MessageInput from "./components/MessageInput";

function App() {
  const [selectedChatId, setSelectedChatId] = useState(dummyChats[0].id);
  const [messages, setMessages] = useState(dummyMessages);
  const currentMessages = messages[selectedChatId];

  const chats = dummyChats.map((chat) => {
    const list = messages[chat.id];
    return { ...chat, lastMessage: list[list.length - 1] };
  });

  const handleSend = (text) => {
    const newMessage = {
      id: crypto.randomUUID(),
      content: text,
      sender: currentUser,
      timestamp: new Date(),
      isRead: true,
    };
    setMessages({
      ...messages,
      [selectedChatId]: [...messages[selectedChatId], newMessage],
    });
  };

  const handleDelete = (messageId) => {
    if (!window.confirm("本当に削除しますか？")) return;
    setMessages({
      ...messages,
      [selectedChatId]: messages[selectedChatId].filter(
        (message) => message.id !== messageId,
      ),
    });
  };

  return (
    <div className="flex h-screen">
      <div className="w-72 border-r border-gray-300 overflow-y-auto">
        <ChatList
          chats={chats}
          selectedChatId={selectedChatId}
          onSelect={setSelectedChatId}
        />
      </div>
      <div className="flex-1 flex flex-col min-h-0">
        <MessageWindow messages={currentMessages} onDelete={handleDelete} />
        <MessageInput onSend={handleSend} />
      </div>
    </div>
  );
}

export default App;
