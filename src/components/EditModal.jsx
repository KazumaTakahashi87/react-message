import { useState } from "react";

function EditModal({ message, onSave, onCancel }) {
  const [text, setText] = useState(message.content);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-96">
        <h2 className="font-bold mb-2">メッセージを編集</h2>
        <textarea
          className="w-full border border-gray-300 rounded p-2"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex justify-end gap-2 mt-4">
          <button
            className="px-4 py-1 border border-gray-300 rounded"
            onClick={onCancel}
          >
            キャンセル
          </button>
          <button
            className="px-4 py-1 bg-blue-500 text-white rounded disabled:opacity-50"
            onClick={() => onSave(text)}
            disabled={text.trim() === ""}
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditModal;
