import { Button } from "@mui/material"
export default function FileUpload({title,file,setfile,setErrorMessages})
{
    const handleIcon=(e)=>{
        setfile({filename:URL.createObjectURL(e.target.files[0]),bytes:e.target.files[0]})
        setErrorMessages((prev)=>({...prev,'icon':''}))
     }
    return(<div style={{display:'flex'}}>

            <Button component='label' variant="contained">
            <input onChange={handleIcon} type='file' hidden accept="image/*"/>
                {title}
            </Button>
            <img src={file.filename} style={{width:35,marginLeft:10,borderRadius:5}}/>
    </div>)
}