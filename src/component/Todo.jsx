import React, { useState } from 'react'
import './todo.css'


export default function Todo() {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

   
      
  return (
    <div className='main'>
    <div className='container'>
      <h1 className='h1'>My To-do List</h1>
      <form>
        <input type="text" name="Task" placeholder="Add new tasks" className='task'/>
        <br></br><br></br>
        <button type="Add" className="button">ADD</button>
      </form>
    </div>
    </div>




    
  )
}
