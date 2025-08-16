import ToDoItem from "./ToDoItem.jsx";

export default function ToDoList({ todos, toggleComplete, deleteTodo, editTodo }) {
  if (!todos.length) {
    return <p className="text-gray-500">No tasks yet. Add one above!</p>;
  }

  return (
    <ul className="w-full max-w-md">
      {todos.map((todo) => (
        <ToDoItem
          key={todo.id}
          todo={todo}
          toggleComplete={toggleComplete}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </ul>
  );
}