export type TaskStatus = "todo" | "in-progress" | "review" | "done";

export interface Task{
    id: number,
    title: string,
    description: string;
    status: TaskStatus;
    proirity: "low" | "medium" | "high"
}