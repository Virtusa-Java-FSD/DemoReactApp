import { Button } from "react-bootstrap";
type Props = {
    label: string;
    onClick?: ()=>void;
    type?: "button" | "submit" | "delete";
}


const Buttons:React.FC<Props> = ({label, onClick, type = "button"})=>{
    return(
        <>
            <Button variant="primary"
            onClick={onClick}>
                {label}
            </Button>
        </>
    )
}

export default Buttons;