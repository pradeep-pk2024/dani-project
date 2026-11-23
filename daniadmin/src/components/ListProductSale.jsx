import { Grid } from "@mui/material"
import { useDispatch, useSelector } from "react-redux"
import PlusMinus from '../components/PlusMinus'
import {addProduct, deleteProduct} from "../store/Slicer";

export default function ListProductSale({refresh,setRefresh}){
    const products=useSelector((state)=>state.products)
    var dispatch=useDispatch()
    var productData=Object.values(products)  
    const handleQtyChange=(value,item)=>{
        if(value==0)
        {
            dispatch(deleteProduct([item?.productid]))
        }
        else
        {
            var updateItem={...item,qty:value}
            dispatch(addProduct([item?.productid,updateItem]))
        }
        //setRefresh(!refresh)        
    }

    const showList=()=>{
        return productData.map((item,i)=>{
            return <Grid container key={item?.productid || i} style={{marginTop:5}}>
                <Grid size={1}>{i+1}</Grid>
                <Grid size={3}>{item?.title}</Grid>
                <Grid size={2}>{Number(item?.price || 0).toFixed(2)}</Grid>
                <Grid size={2}>{Number(item?.offerprice || 0).toFixed(2)}</Grid>
                <Grid size={2}><PlusMinus qty={item?.qty} onChange={(value)=>handleQtyChange(value,item)} /></Grid>
                <Grid size={2} style={{display:'flex',justifyContent:'right'}}>{item?.offerprice>0?(item?.offerprice*item?.qty).toFixed(2):(item?.price*item?.qty).toFixed(2)}</Grid>
         </Grid>
        })
    }
    return(<div>
        {showList()}
    </div>)
}