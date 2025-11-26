import { createContext } from "react";

interface ContextType {
    value: string;
    size: number;
    setValue: (newValue:string)=>void;
    setSize: (newSize: number)=> void;
}

const ValueContext = createContext<ContextType | undefined>(undefined);


export default ValueContext;