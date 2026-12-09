import { format } from "date-fns";

function ChatList({ chats, selectedChatId, onSelect }) {
  return (
    <ul>
      {chats.map((chat) => (
        <li
          key={chat.id}
          onClick={() => onSelect(chat.id)}
          style={{
            background: chat.id === selectedChatId ? "#e0e0e0" : "white",
          }}
        >
          <img src={chat.participants[0].avatar} alt={chat.name} />
          <p>{chat.name}</p>
          <p>{chat.lastMessage.content}</p>
          <span>{format(chat.lastMessage.timestamp, "HH:mm")}</span>
        </li>
      ))}
    </ul>
  );
}

export default ChatList;
