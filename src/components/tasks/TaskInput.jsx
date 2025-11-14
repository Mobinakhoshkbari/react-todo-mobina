import { useState } from "react";

export default function TaskInput({ addTask }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === "") return;

    addTask(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-5">
      <input
        type="text"
        className="flex-1 p-3 border rounded-xl outline-none"
        placeholder="Add new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="px-6 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
        Add
      </button>
    </form>
  );
}
