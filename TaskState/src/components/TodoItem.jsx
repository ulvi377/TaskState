import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

function TodoItem({ todo, completeTodo, askDelete }) {
  return (
    <div className="todo-item">
      <button
        className="icon-btn"
        onClick={() => completeTodo(todo.id)}
      >
        <FaCheckCircle color="green" size={30} />
      </button>

      <span className={todo.completed ? "completed" : ""}>
        {todo.text}
      </span>

      <button
        className="icon-btn"
        onClick={() => askDelete(todo)}
      >
        <FaTimesCircle color="red" size={30} />
      </button>
    </div>
  );
}

export default TodoItem;