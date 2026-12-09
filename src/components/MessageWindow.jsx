import { format } from "date-fns";

function MessageWindow({ messages }) {
  return (
    <div>
      {messages.map((message) => {
        const isMine = message.sender.id === "current";
        return (
          <div key={message.id} className={isMine ? "text-right" : "text-left"}>
            <p
              className={`inline-block px-3 py-2 rounded-xl ${
                isMine ? "bg-green-200" : "bg-gray-200"
              }`}
            >
              {message.content}
            </p>
            <div className="text-xs text-gray-500">
              {format(message.timestamp, "HH:mm")}
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default MessageWindow;
