import { TextField, Grid, Button } from "@mui/material";
import { postData } from "../services/FetchNodeServices";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct } from "../store/Slicer";
import ListProductSale from "./ListProductSale";
import BillTotal from "./BillTotal"
import ProductSearch from "./ProductSearch";

export default function AddProductsBill() {
    const [productId, setProductId] = useState('')
    const [productData, setProductData] = useState('')
    const [message, setMessage] = useState('')
    const [refresh, setRefresh] = useState(false)
    const [mobileno, setMobileno] = useState('')
    const [dob, setDob] = useState('')
    const [customerName, setCustomerName] = useState('')


    const dispatch = useDispatch()
    const cartItems = useSelector((state) => state.products)
    const searchByProductId = async () => {
        var response = await postData('product/display_product_by_id', { productid: productId })
        if (response.status) {
            var product = response.data
            setProductData(product)
            product['qty'] = 1
            dispatch(addProduct([product.productid, product]))
            setMessage('')
        }
        else {
            setMessage(response.message)
        }
    }
    function handleEnter(e) {
        if (e.key == "Enter") {
            searchByProductId()
        }
    }
    async function handleBill() {
        var cd = new Date
        var cdate = cd.getFullYear() + "/" + (cd.getMonth() + 1) + "/" + cd.getDate()
        var ctime = cd.getHours() + ":" + cd.getMinutes() + ":" + cd.getSeconds()
        var cartArray = Object.values(cartItems).map((item) => {
              return { productid: item.productid, title: item.title, price: item.price, offerprice: item.offerprice, amount: item.offerprice * item.qty, qty: item.qty }
            })
        var res = await postData('searchproduct/generate_bill', { mobileno, dob, customername: customerName, billdate: cdate, billtime: ctime, cart: cartArray })
    }
    const heading = () => {
        return <Grid container style={{ marginTop: 5, fontSize: 20, fontWeight: 'bold', color: '#009432' }}>
            <Grid size={1}>Sn</Grid>
            <Grid size={3}>title</Grid>
            <Grid size={2}>price</Grid>
            <Grid size={2}>offer</Grid>
            <Grid size={2}>Qty</Grid>
            <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }} >Amount</Grid>

        </Grid>
    }


    return (<div style={{ display: 'flex', width: '90%', justifyContent: 'space-between', margin: 10 }}>
        <div style={{ display: 'flex', width: '40%', height: 800, border: '1px solid black', padding: 5, flexDirection: 'column' }}>
            <ProductSearch />
        </div>

        <div style={{ display: 'flex', width: '50%', height: 800, border: '1px solid black', padding: 5, flexDirection: 'column' }}>
            <div style={{ display: 'flex', margin: 8 }}>
                <Grid container spacing={2}>
                    <Grid size={6}>
                        <TextField fullWidth onChange={(e) => setMobileno(e.target.value)} size="small" label="Mobile Number" />
                    </Grid>
                    <Grid size={6}>
                        <TextField fullWidth type="date" onChange={(e) => setDob(e.target.value)} size="small" />
                    </Grid>
                    <Grid size={12}>
                        <TextField fullWidth onChange={(e) => setCustomerName(e.target.value)} size="small" label="Customer Name" />
                    </Grid>


                    <Grid size={12}>
                        <TextField onKeyDown={(handleEnter)} onChange={(e) => setProductId(e.target.value)} size="small" fullWidth label="search Product id" />
                        <span style={{ fontSize: 10, color: 'red' }}>{message}</span>
                    </Grid>

                    <Grid size={12}>
                        <div>
                            {heading()}
                        </div>
                        <div >
                            <ListProductSale refresh={refresh} setRefresh={setRefresh} />
                        </div>
                        <div>
                            <BillTotal />
                        </div>
                    </Grid>
                </Grid>
            </div>
            <Button onClick={handleBill}> Generate Bill</Button>

        </div>

    </div>)

}