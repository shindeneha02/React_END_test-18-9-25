import react, { useEffect, useState } from "react";
const ToDoList=()=>{
    const[tasks, setTasks]=useState([]);
    const[input,setInput]=useState("");
    const[filter,setFilter]=useState("all");
     
    useEffect(()=>{
        const stored=JSON.parse(localStorage.getItem("tasks"))||[];
        setTasks(stored);
    },[]);

    useEffect(()=>{
        localStorage.setItem("tasks",JSON.stringify(tasks));
    },[tasks]);

    const handleAdd=()=>{
        if(input.trim()==="")
            return alert("please enter the task");
        setTasks([...tasks,{id:Date.now(),text:input.trim(),completed:false}]);
        setInput("");
    };
    const handleToggle=(id)=>{
        setTasks(
            tasks.map((task)=>
            task.id===id?{...task,completed:!task.completed}:task
            )
        )
    }

    const handleDelete=(id)=>{
        if(window.confirm("do you want to delete the task?")){
            setTasks(tasks.filter((task)=>task.id!==id))
        }
    }

    const filteredTasks=tasks.filter((task)=>{
        if(filter==="completed")
            return task.completed;
        if(filter==="pending")
            return !task.completed;
        return true;
    });

    return(
        <div style={{padding:"20px"}}>
            <h1> TO DO List</h1>

            <input
            type="text"
            value={input}
            placeholder="eneter task"
            onChange={(e)=>setInput(e.target.value)}
            />
            <button onClick={handleAdd}>add</button>

            <div style={{marginTop:"10px"}}>
                <button onClick={()=>setFilter("all")}>All</button>
                 <button onClick={()=>setFilter("completed")}>Completed</button>
                 <button onClick={()=>setFilter("pending")}>Pending</button>
             </div>
             <ol>
                {filteredTasks.map((task)=>(
                    <li key={task.id} style={{textDecoration:task.completed ? "line-through":"none"}}>
                    <span onClick={()=>handleToggle(task.id)}>{task.text}</span>
                    <button onClick={()=>handleDelete(task.id)}>delete</button>
                    </li>
                ))}
             </ol>
        </div>
    )

}
export default ToDoList;