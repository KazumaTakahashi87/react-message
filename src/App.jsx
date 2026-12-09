import { dummyChats } from "./data";
import ChatList from "./components/ChatList";

function App() {
  return (
    <div>
      <ChatList chats={dummyChats} />
    </div>
  );
}

export default App;
