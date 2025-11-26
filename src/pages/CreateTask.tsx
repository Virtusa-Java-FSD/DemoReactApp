import { useContext, useState } from "react";
import Input from "../components/Input";
import Select from "../components/Select";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import Buttons from "../components/Button";
import Accordions from "../components/Accordion";
import Tables from "../components/Table";
import { Col, Container, Row } from "react-bootstrap";
import ThemeContext from "../contexts/ThemeContext";

export default function CreateTask (){
    const [title, setTitle] = useState("");
    const [priority, setPriority] = useState("");

    const navigate = useNavigate();

    const handleSubmit = ()=>{
        alert(`task created ${title} with ${priority} Priority`);
        navigate("/tasks");
    }

    const themeContext = useContext(ThemeContext);
    const{theme, toggleTheme} = themeContext;

    return(
        <div>
            <h3>Create Task</h3>
            <p>{theme}</p>
            <button onClick={toggleTheme}>Change  Theme</button>
            <Container>
                <Row>
                    <Col xs md = {6} lg = {4} xl = {3}>
                        <Input label="Title" value={title} onChange={setTitle}></Input>
                        <Select label="Priority" value={priority} onChange={setPriority}
                        option={[
                            {label:"LOW", value:"low"},
                            {label:"MEDIUM", value:"medium"},
                            {label:"HIGH", value:"high"}
                        ]}
                        >
                        </Select>

                        <Buttons type="button" label="create task" onClick={handleSubmit}></Buttons>

                    </Col>
                    <Col xs md = {6} lg = {4} xl = {3}>
                        <Accordions></Accordions>
                    </Col>

                     <Col xs md = {6} lg ={4} xl = {3}>
                        <Accordions></Accordions>
                    </Col>
                     <Col xs md = {6} lg = {4} xl = {3}>
                        <Accordions></Accordions>
                    </Col>
                    <Col xs md = {6} lg xl = {3}>
                        <Tables></Tables>
                    </Col>
                </Row>
            </Container>
            
           
        </div>
    )
}