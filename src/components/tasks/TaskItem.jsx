import { useState } from "react";
import { FiTrash2, FiEdit3, FiCheck } from "react-icons/fi";

export default function TaskItem({ task, deleteTask, editTask }) {
  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  return (
    <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow mb-3">

      {editing ? (
        <input
          className="border px-3 py-2 rounded-lg flex-1"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
      ) : (
        <span className="text-lg">{task.text}</span>
      )}

      <div className="flex items-center gap-4">

        {editing ? (
          <FiCheck
            size={22}
            className="cursor-pointer text-green-600"
            onClick={() => {
              editTask(task.id, newText);
              setEditing(false);
            }}
          />
        ) : (
          <FiEdit3
            size={22}
            className="cursor-pointer text-blue-600"
            onClick={() => setEditing(true)}
          />
        )}

        <FiTrash2
          size={22}
          className="cursor-pointer text-red-600"
          onClick={() => deleteTask(task.id)}
        />
      </div>
    </div>
  );
}
