import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useEffect, useState } from "react";

export default function PlusMinus(props) {

    const [value, setValue] = useState(1)
    useEffect(function(){setValue(props?.qty)},[props?.qty])
    const handleIncreament = () => {
        var t = value + 1
        setValue((prev) => prev + 1)
        props.onChange(t)


    }
    const handleDecrement = () => {
        var t = value - 1
        if (t>0) {
            setValue((prev) => prev - 1)
        }
        props.onChange(t)
    }

    return (<div style={{ display: 'flex', justifyContent: 'center', width: 50, height: 'auto', background: '#009432', padding: 5, borderRadius: 8 }}>
        <div style={{ width: '100%', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><RemoveIcon size="small" style={{ fontSize: 12, fontWeight: 'bold' }} onClick={handleDecrement} /></div>
            <div>{value}</div>
            <div><AddIcon size="small" style={{ fontSize: 12, fontWeight: 'bold' }} onClick={handleIncreament} /></div>

        </div>

    </div>)

}