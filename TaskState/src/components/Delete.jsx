function Delete({ todo, deleteItem, cancelDelete }) {
  return (
    <div className="modal">
      <div className="modal-box">
        <h2>Warning</h2>

        <p>
          Are you sure you want to delete <b>{todo.text}</b>?
        </p>

        <div className="modal-buttons">
          <button className="yes" onClick={deleteItem}>
            YES
          </button>

          <button className="no" onClick={cancelDelete}>
            NO
          </button>
        </div>
      </div>
    </div>
  );
}

export default Delete;