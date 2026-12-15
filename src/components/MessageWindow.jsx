import { format } from "date-fns";

function MessageWindow({ messages, onDelete, onEdit }) {
  return (
    <div className="flex-1 overflow-y-auto p-4">
      {messages.map((message) => {
        const isMine = message.sender.id === "current";
        return (
          <div key={message.id} className={isMine ? "text-right" : "text-left"}>
            <p
              className={`inline-block px-3 py-2 rounded-xl whitespace-pre-wrap text-left ${
                isMine ? "bg-green-200" : "bg-gray-200"
              }`}
            >
              {message.content}
            </p>
            <div className="text-xs text-gray-500">
              {format(message.timestamp, "HH:mm")}
            </div>
            {isMine && (
              <>
                <button
                  className="text-xs text-blue-500 underline mr-2"
                  onClick={() => onEdit(message)}
                >
                  編集
                </button>
                <button
                  className="text-xs text-red-500 underline"
                  onClick={() => onDelete(message.id)}
                >
                  削除
                </button>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
export default MessageWindow;
