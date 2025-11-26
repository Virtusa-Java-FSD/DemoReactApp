import { useState } from "react";
import ThemeContext from "../contexts/ThemeContext";

interface ThemeContextProps{
    children:React.ReactNode;
}

const ThemeProvider:React.FC<ThemeContextProps> = ({children})=>{
    const [theme, setTheme] = useState<"light"|"dark">("light");

    const toggleTheme = ()=>{
        setTheme((prev)=>(prev==="light"?"dark":"light"));
    }
    return(

        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider;