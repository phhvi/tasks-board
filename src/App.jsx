import { useState } from "react";
import "./App.css";
import CreateTaskForm from "./CreateTaskForm";
const initialData = [
  { id: "1", title: "Learn React", status: "todo" },
  { id: "2", title: "Build Todo App", status: "in-progress" },
  { id: "3", title: "Review PR", status: "done" },
];

function App() {
  const [showForm, setShowForm] = useState(false);
  const [tasks, setTasks] = useState(initialData);
  const [searchVal, setSearchVal] = useState("");
  const [filterVal, setFilterVal] = useState("");

  const handleAddNewTask = (task) => {
    setTasks([...tasks, task]);
  };
  const handleDeleteTask = (idx) => {
    setTasks(tasks.filter((task) => task.id !== idx));
  };

  const handleOnSearchChange = (val) => {
    setSearchVal(val);
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchVal.toLowerCase()) &&
    filterVal !== ""
      ? task.status === filterVal
      : true,
  );

  return (
    <>
      <div className="container">
        <h2>TASK BOARD</h2>
        {showForm && (
          <div className="modal-overlay" onClick={() => setShowForm(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <CreateTaskForm
                onAddTask={handleAddNewTask}
                setShowForm={setShowForm}
              />
            </div>
          </div>
        )}
        <div className="search-and-add-btn">
          {/* enable filter task by name, partial searching*/}
          <div className="search">
            <label htmlFor="search">Search tasks:</label>
            <input
              type="text"
              id="search"
              value={searchVal}
              onChange={(e) => handleOnSearchChange(e.target.value)}
            ></input>
          </div>
          <div className="search">
            <label htmlFor="filter">Filter tasks:</label>
            <select
              name="filter"
              id="filter"
              value={filterVal}
              required
              onChange={(e) => setFilterVal(e.target.value)}
            >
              <option value={""}>--</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <button onClick={() => setShowForm(true)}>Add new task</button>
        </div>
        <div className="task-list">
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                {/* //delete button for each task. show title, status */}
                <th>Action</th>
              </tr>
            </thead>
            {filteredTasks.length ? (
              <tbody>
                {filteredTasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.title}</td>
                    <td>{task.status}</td>
                    <td>
                      <button onClick={() => handleDeleteTask(task.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            ) : (
              <tbody>
                <tr>
                  <td colSpan={3} className="no-task-msg">
                    There're no tasks to show! Try adding more and make it a
                    productive day. I'm here with ya
                  </td>
                </tr>
              </tbody>
            )}
          </table>
        </div>
      </div>
    </>
  );
}

export default App;
