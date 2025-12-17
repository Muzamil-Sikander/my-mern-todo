// client/src/App.jsx
import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [taskInput, setTaskInput] = useState("");
  const [todos, setTodos] = useState([]);

  // === READ (GET) ===
  useEffect(() => {
    axios.get('https://my-mern-todo-production.up.railway.app')
      .then(result => setTodos(result.data))
      .catch(err => console.log(err))
  }, [])

  // === CREATE (POST) ===
  const handleAdd = () => {
    if(taskInput.trim() === "") return;
    axios.post('https://my-mern-todo-production.up.railway.app/add', { task: taskInput })
      .then(result => {
        setTodos([...todos, result.data]); 
        setTaskInput(""); 
      })
      .catch(err => console.log(err))
  }

  // === UPDATE (PUT) ===
  const handleEdit = (id) => {
    axios.put('https://my-mern-todo-production.up.railway.app/update/' + id)
      .then(result => {
         const updatedList = todos.map(todo => {
            if(todo._id === id) {
               return result.data;
            }
            return todo;
         })
         setTodos(updatedList);
      })
      .catch(err => console.log(err))
  }

  // === DELETE ===
  const handleDelete = (id) => {
    axios.delete('hhttps://my-mern-todo-production.up.railway.app/delete/' + id)
      .then(result => {
        const updatedList = todos.filter(todo => todo._id !== id);
        setTodos(updatedList);
      })
      .catch(err => console.log(err))
  }


  // === The New Visual Part (JSX) ===
  return (
    // Changed main wrapper class
    <div className="app-container">
      <h2>My Todo List</h2>
      
      <div className="create-form">
        <input 
          type="text" 
          placeholder="What needs to be done?" 
          value={taskInput} 
          onChange={(e) => setTaskInput(e.target.value)} 
          // Allow pressing "Enter" to submit
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
        />
        {/* Added class btn-add */}
        <button className="btn-add" type="button" onClick={handleAdd}>Add Task</button>
      </div>

      <div className="task-list-area">
      {
        todos.length === 0 
        ? 
        <div className="no-records"><h2>No tasks yet! Add one above.</h2></div>
        :
        // We added 'index' here to track the numbering
        todos.map((todo, index) => (
          <div key={todo._id} className='task-container'>
             
             {/* Left side: Number, Icon, Text */}
             <div className="task-left" onClick={() => handleEdit(todo._id)}>
                {/* Display the index + 1 so it starts at 1 instead of 0 */}
                <span className="task-number">{index + 1}.</span>

                <span className="checkbox-icon">
                  {todo.done ? "✅" : "⬜"} {/* Using a cleaner empty box icon */}
                </span>
                
                <span className={`task-text ${todo.done ? "task-done" : ""}`}>
                  {todo.task}
                </span>
             </div>

            {/* Right side: Delete button */}
             <button className='btn-delete' onClick={() => handleDelete(todo._id)}>Delete</button>
          </div>
        ))
      }
      </div>
    </div>
  )
}

export default App