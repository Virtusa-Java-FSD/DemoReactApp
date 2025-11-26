import { useState } from "react";
import ValueContext from "../contexts/ValueContext";

interface ValueContextPRops{
    children: React.ReactNode;
}

const ValueContextProvider: React.FC<ValueContextPRops>=({children})=>{
    const[value, setValue] = useState<string>("");
    const[size, setSize] = useState<number>(0);
    
    return(
        <ValueContext.Provider value={{value, setValue, size, setSize}}>
            {children}
        </ValueContext.Provider>
    )
}

export default ValueContextProvider;