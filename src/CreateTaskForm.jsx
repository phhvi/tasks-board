import { useState } from "react";
import "./CreateTaskForm.css";
function CreateTaskForm({ onAddTask, setShowForm }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");
  const handleClearForm = () => {
    setTitle("");
    setStatus("todo");
  };
  return (
    <>
      {/* // co th reset, clear form. done add task */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onAddTask({ title: title, status: status });
          setShowForm(false);
        }}
      >
        <div className="form">
          New Task
          <div className="field">
            <label htmlFor="title">Title</label>
            <input
              name="title"
              id="title"
              value={title}
              required
              onChange={(e) => setTitle(e.target.value)}
            ></input>
          </div>
          <div className="field">
            <label htmlFor="status">Status</label>
            <select
              name="status"
              id="status"
              value={status}
              required
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div className="btn-group">
            <button onClick={handleClearForm}>Clear</button>
            <button type="submit">Add</button>
          </div>
        </div>
      </form>
    </>
  );
}
export default CreateTaskForm;
