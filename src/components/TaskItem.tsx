import type { Task } from "../types/Task"
import Card from "./Card"

type Props= {
    task: Task
}

export default function TaskItem({task}: Props){
    return(
        <Card>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>{task.status}</p>
            <p>{task.proirity}</p>
        </Card>
    )
}