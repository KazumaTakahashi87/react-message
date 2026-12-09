import { format } from "date-fns";

function ChatList({ chats }) {
  return (
    <ul>
      {chats.map((chat) => (
        <li key={chat.id}>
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
