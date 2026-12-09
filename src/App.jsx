import MessageWindow from "./components/MessageWindow";
import { useState } from "react";
import { dummyChats, dummyMessages } from "./data";
import ChatList from "./components/ChatList";

function App() {
  const [selectedChatId, setSelectedChatId] = useState(dummyChats[0].id);
  const [messages, setMessages] = useState(dummyMessages);
  const currentMessages = messages[selectedChatId];
  return (
    <div>
      <ChatList
        chats={dummyChats}
        selectedChatId={selectedChatId}
        onSelect={setSelectedChatId}
      />
      <MessageWindow messages={currentMessages} />
    </div>
  );
}

export default App;
