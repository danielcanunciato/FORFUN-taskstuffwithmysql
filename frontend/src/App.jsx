import { useState, useEffect } from "react";
import "./App.css"

export default function App() {

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  async function GET__TASKS() {

    try {

      const res = await fetch("http://localhost:4040/tasks");

      if (!res.ok) {
        throw new Error("Error while fetching tasks.");
      }

      const data = await res.json();

      if (Array.isArray(data)) {
        setTasks(data);
      } else {
        setTasks([]);
      }

    } catch (err) {
      console.error(err);
    }

  }

  useEffect(() => {
    GET__TASKS();

  }, []);

  useEffect(() => {
    GET__TASKS();
  }, [tasks])


  async function addTask() {

    try {

      const res = await fetch("http://localhost:4040/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          newTask: task
        })
      });

      if (!res.ok) {
        throw new Error("Error adding task");
      }

      // OPTIONAL: refresh tasks after adding
      const createdTask = await res.json();

      setTasks([...tasks, createdTask]);

      setTask("");

    } catch (err) {
      console.error(err);
    }

  }



  async function deleteTask(id) {

    try {

      const res = await fetch(`http://localhost:4040/tasks/${id}`, {
        method: "DELETE"
      });

      if (!res.ok) {
        throw new Error("Error deleting task");
      }

      // Remove from frontend instantly
      setTasks(tasks.filter((task) => task.id !== id));

    } catch (err) {
      console.error(err);
    }

  }



  return (
    <>

      <h1>TASKS SYSTEM WITH DATABASE</h1>

      <div className="container">
        <div className="inputContainer">

          <input
            type="text"
            className="input"
            placeholder="Go to the store tomorrow"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addTask} className="addButton">
            Add
          </button>

          </div>



          <div className="taskContainer">

          {tasks.length === 0 ? (

            <p>No tasks added yet.</p>

          ) : (

            tasks.map((item) => (

              <div key={item.id} className="taskItem">

                <span>{item.task}</span>

                <button
                  onClick={() => deleteTask(item.id)}
                  className="deleteButton"
                >
                  Delete
                </button>

              </div>

            ))

          )}

          </div>
      </div>

    </>
  );
}