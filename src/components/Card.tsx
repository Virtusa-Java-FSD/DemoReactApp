import type { ReactNode } from "react";

type Props = {
    children: ReactNode
}
const Card:React.FC<Props> = ({children})=>{
    return(
        <>
            <div style={
                {
                    margin: "10px",
                    border: "1px solid black",
                    padding: "5px",
                    background: "black",
                    color: "white"                    
                }
            }>
                {children}
            </div>
        </>
    )
}

export default Card;