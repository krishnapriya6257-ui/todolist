import React, { useState } from 'react'

const Todo = () => {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // Add new task
  const addTask = (e) => {
    e.preventDefault();
    if (task.trim() === '') return;
    setTasks([...tasks, task]);
    setTask('');
  };

  // Delete task
  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div 
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#f2f2f2"
      }}
    >
      <div 
        style={{
          padding: "20px",
          borderRadius: "10px",
          backgroundColor: "white",
          boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
          width: "350px"
        }}
      >
        <h1 style={{ backgroundColor: "green", color: "white", padding: "10px", borderRadius: "5px", textAlign: "center" }}>
          To-Do List
        </h1>

        <form onSubmit={addTask} style={{ marginBottom: "15px" }}>
          <input 
            type="text" 
            value={task} 
            onChange={(e) => setTask(e.target.value)} 
            placeholder="Enter task..." 
            style={{ width: "70%", padding: "8px", fontSize: "16px" }} 
          />
          <button type="submit" style={{ padding: "8px 12px", marginLeft: "5px", backgroundColor: "green", color: "white", border: "none", borderRadius: "5px" }}>
            Add
          </button>
        </form>

        <ul style={{ listStyleType: "none", padding: 0 }}>
          {tasks.map((t, index) => (
            <li key={index} style={{ marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>{t}</span>
              <button 
                onClick={() => deleteTask(index)} 
                style={{ backgroundColor: "red", color: "white", border: "none", borderRadius: "5px", padding: "5px 10px" }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Todo
