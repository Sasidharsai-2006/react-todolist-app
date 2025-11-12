import React, { useState } from "react";
import "./ToDoListApp.css";

function ToDoListApp() {
  const [list, setList] = useState([
    {
      id: 1,
      task: "ReactJs",
    },
    {
      id: 2,
      task: "Python",
    },
    {
      id: 3,
      task: "HTML",
    },
  ]);

  const [inputValue, setInputValue] = useState("");
  const [newId, setNewId] = useState(4);

  function AddTask() {
    if (inputValue.trim() === "") {
      alert("Please provide task");
    } else {
      let newTask = [
        ...list,
        {
          id: newId,
          task: inputValue,
        },
      ];
      setList(newTask);
      setInputValue("");
      setNewId(newId + 1);
    }
  }

  function deleteTask(id) {
    let delList = list.filter((t) => {
      return t.id !== id;
    });
    setList(delList);
  }

  return (
    <div className="container">
      <h1>ToDoList App</h1>

      <div className="input-group">
        <input
          className="form-control"
          type="text"
          onChange={(e) => {
            setInputValue(e.target.value);
          }}
          value={inputValue}
          placeholder="Enter a new task"
        />

        <button
          type="button"
          className="btn btn-primary"
          onClick={AddTask}
        >
          ADD
        </button>
      </div>

      <ul className="list-group">
        {list.map((t) => {
          return (
            <li key={t.id} className="list-group-item">
              {t.task}
              <button
                onClick={() => deleteTask(t.id)}
                className="btn btn-danger btn-sm"
                style={{
                  marginLeft: "10px",
                  borderRadius: "50%",
                  padding: "2px 8px",
                }}
              >
                ❌
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default ToDoListApp;
