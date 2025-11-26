import { useContext } from "react";
import { demoTasks } from "../data/DemoTasks";
import ValueContext from "../contexts/ValueContext";
import ThemeContext from "../contexts/ThemeContext";
import useStepCounter from "../hooks/useStepCounter";

export default function DashBoard(){

    const valueContext = useContext(ValueContext);
    const {value, setValue, size, setSize} = valueContext;
      const themeContext = useContext(ThemeContext);
    const{theme, toggleTheme} = themeContext;

    const {count, increment, decrement, reset} = useStepCounter(10, 5);
    return(
        <div style={
            {
                padding: "10px"
            }
        }>
            <h2>Dashboard</h2>
            <p>Total task: {demoTasks.length}</p>
            <p>Completed Tasks: {demoTasks.filter(t => t.status === "done").length}</p>
            <p>{value}</p>
            <div>
                 
                <p>{theme}</p>
                <button onClick={toggleTheme}>Change Theme</button>
            </div>
            <div>
                <p>COUNT: {count}</p>
                <button onClick={increment}>+5</button>
                <button onClick={decrement}>-5</button>
                <button onClick={reset}>reset</button>
            </div>
        </div>
    )
}


