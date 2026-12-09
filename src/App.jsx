import { useState } from "react";
import { dummyChats, dummyMessages } from "./data";
import ChatList from "./components/ChatList";

function App() {
  const [selectedChatId, setSelectedChatId] = useState(dummyChats[0].id);
  const [messages, setMessages] = useState(dummyMessages);

  return (
    <div>
      <ChatList
        chats={dummyChats}
        selectedChatId={selectedChatId}
        onSelect={setSelectedChatId}
      />
    </div>
  );
}

export default App;
