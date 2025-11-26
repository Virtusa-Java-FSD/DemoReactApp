import { useParams } from "react-router-dom"
import { demoTasks } from "../data/DemoTasks";
import { useContext } from "react";
import ValueContext from "../contexts/ValueContext";

export default function TaskDetails(){

    const {id} = useParams();
    const task = demoTasks.find(t => t.id == Number(id));

    const valueContext = useContext(ValueContext);

    const { value, setValue, size, setSize} = valueContext;

    if(!task){
        return (<>
        <h2> 404 - TASK NOT FOUND</h2>
        </>)
    }
    return(
        <div>
            <h2>Task Details</h2>
            <p>{task.id}  <b>Title</b> ${task.title}</p>
            <p>{task.description}</p>
            <p>{task.status}  {task.proirity}</p>

            <div>
                <p>{value}</p>
                <button onClick={()=>{setValue("Updated context value")}}>UPDATE CONTEXT</button>
            </div>
        </div>
        
    )
}