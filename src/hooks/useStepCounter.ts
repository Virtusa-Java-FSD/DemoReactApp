import { useState } from "react";

interface useSetCounterReturn {
    count: number;
    increment: ()=>void;
    decrement:()=>void;
    reset:()=>void;
}

const useStepCounter = (initialCount:number = 0, step:number = 1):useSetCounterReturn=>{
    const[count, setCount] = useState<number>(initialCount);
    const increment = ()=>setCount((prev)=>prev + step);
    const decrement = ()=>setCount((prev)=>prev - step);
    const reset = ()=> setCount(initialCount);

    return {count, increment, decrement, reset}
}

export default useStepCounter;