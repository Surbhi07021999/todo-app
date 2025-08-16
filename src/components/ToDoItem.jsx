import { useState } from "react";

export default function ToDoItem({ todo, toggleComplete, deleteTodo, editTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);

  const handleEditToggle = () => {
    if (isEditing && newText.trim()) {
      editTodo(todo.id, newText);
    }
    setIsEditing((v) => !v);
  };

  return (
    <li className="flex justify-between items-center bg-white shadow p-2 mb-2 rounded">
      {isEditing ? (
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          className="border p-1 rounded flex-1 mr-2"
        />
      ) : (
        <span
          className={\`flex-1 cursor-pointer \${todo.completed ? "line-through text-gray-500" : ""}\`}
          onClick={() => toggleComplete(todo.id)}
          title="Click to toggle complete"
        >
          {todo.text}
        </span>
      )}

      <div className="flex gap-3">
        <button
          onClick={handleEditToggle}
          className="text-yellow-600 hover:text-yellow-800"
        >
          {isEditing ? "Save" : "Edit"}
        </button>
        <button
          onClick={() => deleteTodo(todo.id)}
          className="text-red-600 hover:text-red-800"
        >
          Delete
        </button>
      </div>
    </li>
  );
}