type Option = {
    label:string;
    value: string;
}

type Props = {
    label: string;
    value: string;
    option: Option[];
    onChange: (value:string)=>void;
}

export default function Select({label, value,option, onChange}: Props){
    return(<div>
        <label>{label}</label>
        <select value={value} onChange={(e)=>{onChange(e.target.value)}}>
            <option value="">SELECT...</option>
            {
                option.map(
                    (op)=>(
                        <option key={op.value} value={op.value}>{op.label}</option>
                    )
                )

            }
        </select>
    </div>)

}