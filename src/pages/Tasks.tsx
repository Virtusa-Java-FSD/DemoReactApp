import TaskItem from "../components/TaskItem";
import { demoTasks } from "../data/DemoTasks";

export default function Tasks(){
    return(
        <div>
            <h2>All Tasks</h2>
            {
                demoTasks.map(
                    t => <TaskItem key={t.id} task={t}></TaskItem>
                )
            }
        </div>
    )
}