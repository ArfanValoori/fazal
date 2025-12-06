import React, { useState } from 'react'

const ToDoList = () => {
    const [task,setTask] = useState("")  // to store input values
    const [tasks,setTasks] = useState([])  // to store list of task

    function handleAddTask (){
        if(task.trim() !== ""){
            setTasks([...tasks,task]) // add task to list
            setTask("") // clear input
        }
    }
    function handleDeleteTask(index){
        const updatedTasks = tasks.filter((item,i) => i !== index)
        setTasks(updatedTasks)
    }


  return (
    <div>
      <h1>To Do List</h1>
      <input type="text" name="" id="" value={task} onChange={(e) =>{setTask(e.target.value)}}/>
      <button onClick={handleAddTask}>Add</button>
      <ul>
        {tasks.map((item,index) => (
            <li key={index}>{item} <button onClick={()=>{handleDeleteTask(index)}}>Delete</button></li>
        ))}
      </ul>
    </div>
  )
}

export default ToDoList
