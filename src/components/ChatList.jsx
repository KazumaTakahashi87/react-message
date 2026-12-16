import { format } from "date-fns";

function ChatList({ chats, selectedChatId, onSelect }) {
  return (
    <ul className="list-none p-0 m-0">
      {chats.map((chat) => (
        <li
          key={chat.id}
          onClick={() => onSelect(chat.id)}
          className={`flex items-center gap-3 p-3 cursor-pointer ${
            chat.id === selectedChatId ? "bg-gray-200" : "bg-white"
          }`}
        >
          <img
            className="w-10 h-10 rounded-full"
            src={chat.participants[0].avatar}
            alt={chat.name}
          />
          <div className="flex-1 min-w-0">
            <p className="font-bold">{chat.name}</p>
            <p className="text-sm text-gray-600 truncate">
              {chat.lastMessage.content}
            </p>
          </div>
          <span className="text-xs text-gray-500">
            {format(chat.lastMessage.timestamp, "HH:mm")}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default ChatList;
