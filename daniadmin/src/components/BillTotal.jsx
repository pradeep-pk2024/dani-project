import { Grid } from "@mui/material"
import { useDispatch, useSelector } from "react-redux"


export default function ListProductSale({ refresh, setRefresh }) {
    const products = useSelector((state) => state.products)
    var dispatch = useDispatch()
    var productData = Object.values(products)
    var total_amount = productData.reduce((t, item) => {
        var price = item?.offerprice > 0 ? item.offerprice : item.price
        var amt = price * item?.qty
        return t + amt

    }, 0)

    var actual_amount = productData.reduce((t, item) => {
        var price = item.price
        var amt = price * item?.qty
        return t + amt

    }, 0)

    var gst_amount = productData.reduce((t, item) => {
        var gst = item?.gst
        var price = item?.offerprice>0?item.offerprice:item.price
        var amt = (price * item?.qty)*gst/100
        return t + amt

    }, 0)
    var gst=gst_amount
    var savings = actual_amount - total_amount

    var net_amount = total_amount + gst

    const showBill = () => {

        return <Grid container style={{ marginTop: 5 }}>
            <Grid size={10} style={{ display: 'flex', justifyContent: 'right', fontWeight: 'bold', fontSize: 14 }}>
                <div style={{ display: 'flex', width: 120, justifyContent: 'left' }}>
                    Total Amount
                </div>
            </Grid>
            <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>₹{total_amount.toFixed(2)}</Grid>

            <Grid size={10} style={{ display: 'flex', justifyContent: 'right', fontWeight: 'bold', fontSize: 14 }}>
                <div style={{ display: 'flex', width: 120, justifyContent: 'left' }}>
                    GST
                </div>
            </Grid>
            <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>₹{gst.toFixed(2)}</Grid>

            <Grid size={10} style={{ display: 'flex', justifyContent: 'right', fontWeight: 'bold', fontSize: 14 }}>
                <div style={{ display: 'flex', width: 120, justifyContent: 'left' }}>
                    Net Amount
                </div>
            </Grid>
            <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>₹{net_amount.toFixed(2)}</Grid>

        </Grid>
    }

    return (<div>
        {showBill()}
    </div>)
}