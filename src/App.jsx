import MessageWindow from "./components/MessageWindow";
import { useState } from "react";
import { dummyChats, dummyMessages, currentUser } from "./data";
import ChatList from "./components/ChatList";
import MessageInput from "./components/MessageInput";

function App() {
  const [selectedChatId, setSelectedChatId] = useState(dummyChats[0].id);
  const [messages, setMessages] = useState(dummyMessages);
  const currentMessages = messages[selectedChatId];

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

  return (
    <div className="flex h-screen">
      <div className="w-72 border-r border-gray-300 overflow-y-auto">
        <ChatList
          chats={dummyChats}
          selectedChatId={selectedChatId}
          onSelect={setSelectedChatId}
        />
      </div>
      <div className="flex-1 p-4">
        <MessageWindow messages={currentMessages} />
        <MessageInput onSend={handleSend} />
      </div>
    </div>
  );
}

export default App;
