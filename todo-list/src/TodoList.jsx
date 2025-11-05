import { useState } from "react";
function TodoList(){
    
  const [tasks,settask]=useState(["PERFECT","LET HER GO","STAY"]);
   const [newtask,setnewtask]=useState("");
  

  function handleinputchange(event){
    setnewtask(event.target.value);

  }

  function addTask(){
    if(newtask.trim()!==""){
    settask(t=>[...t,newtask]);
    setnewtask("");
   
     }}
  function deleteTask(index){
    
     const updatestask=tasks.filter((_,i)=>i!==index);
     settask(updatestask);
    
  }
  function editTask(index,newvalue){
    const updatedtask=[...tasks];/* create a copy of the tasks array */
    updatedtask[index]=newvalue; /* update the task at the specified index */
    settask(updatedtask); /* set the updated array as the new state */
  }
       
 function movetaskup(index){
    const updatedtask=[...tasks];/* create a copy of the tasks array */
    if(index>0){
        const temp=updatedtask[index-1];
        updatedtask[index-1]=updatedtask[index];
        updatedtask[index]=temp;
        settask(updatedtask);
    }
    
  }
  function movetaskdown(index){
    const updatedtask=[...tasks];/* create a copy of the tasks array */
    if(index<tasks.length-1){
        const temp=updatedtask[index+1];
        updatedtask[index+1]=updatedtask[index];
        updatedtask[index]=temp;
        settask(updatedtask);
    }
    
  }

  return (
      <div className="todo-list-container">
        <h1>Todo List</h1>
        <div>
          <input
                type="text"
                placeholder="Enter a new task"
                value={newtask}
                onChange={handleinputchange}/>
          <button 
                className="add-button"
                onClick={addTask}>
                    Add Task
        </button>
          </div>
          <ol>
            {tasks.map((task,index) =>
                <li key={index}>
                    <span>{task} </span>
                    <button 
                            className="delete-button" 
                            onClick={() => deleteTask(index)}>
                            Delete
                    </button>
                    <button
                            className="move-up-button"
                            onClick={() => movetaskup(index)}>
                                👆
                    </button>
                    <button
                            className="move-down-button"
                            onClick={() => movetaskdown(index)}>
                                👇
                    </button>
                    <button
                            className="edit-button"
                            onClick={() => {
                                const newvalue = prompt("Edit task:", task);
                                if (newvalue !== null && newvalue.trim() !== "") {
                                    editTask(index, newvalue);
                                }
                            }}>
                                Edit
                    </button>

                    </li>

            )}
          </ol>
         

      </div>
  )
}
    
export default TodoList;