type Props = {
    label: string;
    value: string;
    onChange: (value: string)=>void
}

export default function Input({label, value, onChange}: Props){
    return(
        <div style={
            {
                margin: "5px",
                borderRadius: "4px"
            }
        }>
            <label>{label}</label>
            <input value={value} onChange={(e)=>{onChange(e.target.value)}}></input>
        </div>
    )
}