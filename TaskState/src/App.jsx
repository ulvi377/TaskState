import { useState } from "react";
import "./App.css";

import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import Delete from "./components/Delete";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [deleteTodo, setDeleteTodo] = useState(null);

  
  const addTodo = () => {
    if (text.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setText("");
  };

  // Enter düyməsi
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  // Todo tamamlandı
  const completeTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // Silmə pəncərəsini aç
  const askDelete = (todo) => {
    setDeleteTodo(todo);
  };

  // Todo sil
  const deleteItem = () => {
    setTodos(todos.filter((todo) => todo.id !== deleteTodo.id));
    setDeleteTodo(null);
  };

  // Silməyi ləğv et
  const cancelDelete = () => {
    setDeleteTodo(null);
  };

  return (
    <div className="container">
      <h1>Todo List</h1>

      <TodoForm
        text={text}
        setText={setText}
        addTodo={addTodo}
        handleKeyDown={handleKeyDown}
      />

      <TodoList
        todos={todos}
        completeTodo={completeTodo}
        askDelete={askDelete}
      />

      {deleteTodo && (
        <Delete
          todo={deleteTodo}
          deleteItem={deleteItem}
          cancelDelete={cancelDelete}
        />
      )}
    </div>
  );
}

export default App;