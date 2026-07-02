function TodoForm({ text, setText, addTodo, handleKeyDown }) {
  return (
    <div className="todo-form">
      <input
        type="text"
        placeholder="Add Todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <button onClick={addTodo}>ADD</button>
    </div>
  );
}

export default TodoForm;