import React from "react";
import { TextField, Grid, Button } from "@mui/material";
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { postData } from "../services/FetchNodeServices";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, clearCart } from "../store/Slicer";
import ListProductSale from "./ListProductSale";
import BillTotal from "./BillTotal";
import ProductSearch from "./ProductSearch";
import PrintBill from "./PrintBill";
import { useNavigate } from "react-router-dom"
import PrintIcon from '@mui/icons-material/Print';
import ModeIcon from '@mui/icons-material/Mode';
import AutoDeleteIcon from '@mui/icons-material/AutoDelete';
import CancelIcon from '@mui/icons-material/Cancel';
import NextPlanIcon from '@mui/icons-material/NextPlan';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';




export default function AddProductsBill() {
    const [productId, setProductId] = useState('');
    const [productData, setProductData] = useState('');
    const [message, setMessage] = useState('');
    const [refresh, setRefresh] = useState(false);
    const [value, setValue] = useState(0);
    const [payment, setPayment] = useState('');
    const [mobileno, setMobileno] = useState('');
    const [dob, setDob] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [customerStatus, setCustomerStatus] = useState('');
    const [mobileError, setMobileError] = useState('');
    const [nameError, setNameError] = useState('');

    const [custStatus, setCustStatus] = useState(false)

    const dispatch = useDispatch();
    const navigate = useNavigate()
    const cartItems = useSelector((state) => state.products);

    const searchByProductId = async () => {
        var response = await postData('product/display_product_by_id', { productid: productId });
        if (response.status) {
            var product = response.data;
            setProductData(product);
            product['qty'] = 1;
            dispatch(addProduct([product.productid, product]));
            setMessage('');
        } else {
            setMessage(response.message);
        }
    };


    const handleEditCustomer = async () => {
        var response = await postData('searchproduct/edit_customer', { customername: customerName, dob, mobileno })
        if (response.status) {
            // Popup removed
        }
        else {
            // Popup removed
        }
    }

    const searchMobileNumber = async () => {
        if (!/^[0-9]{10}$/.test(mobileno)) {
            setMobileError('Invalid mobile number');
            setCustomerStatus('');
            return;
        }

        setMobileError('');
        var response = await postData('searchproduct/search_mobileno', { mobileno });

        if (response.status == 0) {
            setCustStatus(false)
            setCustomerName(typeof response.data === 'string' ? response.data : '');
            setDob('');
            setCustomerStatus('New Customer');
            setNameError('');

        } else if (response.status == 1) {
            setCustStatus(true)
            setCustomerName(response.data.customername);
            setDob(response.data.dob || '');
            setCustomerStatus('Old Customer');
            setNameError('');

        } else {
            setCustStatus(false)
            setCustomerStatus('');
            // Popup removed
        }
    };

    async function checkMobileNumber(e) {
        if (e.key == "Enter") {
            e.preventDefault();
            searchMobileNumber();
        }
    }
    function nextBill() {
        window.open('/billing')
    }

    function handleEnter(e) {
        if (e.key == "Enter") {
            searchByProductId();
        }
    }
    function clearEntries() {
        dispatch(clearCart([]))
        setCustStatus(false)
        setCustomerStatus('');
        setCustomerName('')
        setMobileno('')
        setDob('')
        setProductId('')
    }

    async function handleBill() {
        if (Object.keys(cartItems).length == 0) {
            alert("Empty Bill")
            return;
        }
        else {

            if (mobileno.trim() !== '' && !/^[0-9]{10}$/.test(mobileno)) {
                setMobileError('Invalid mobile number');
                return;
            }

            if (/^[0-9]+$/.test(customerName.trim())) {
                setNameError('Invalid customer name');
                return;
            }

            setMobileError('');
            setNameError('');

            var cd = new Date();
            var cdate = cd.getFullYear() + "/" + (cd.getMonth() + 1) + "/" + cd.getDate();
            var ctime = cd.getHours() + ":" + cd.getMinutes() + ":" + cd.getSeconds();

            var cartArray = Object.values(cartItems).map((item) => ({ productid: item.productid, title: item.title, price: item.price, offerprice: item.offerprice, amount: item.offerprice * item.qty, qty: item.qty, gst: item.gst }));

            var res = await postData('searchproduct/generate_bill', { mobileno, dob, customername: customerName, payment, billdate: cdate, billtime: ctime, cart: cartArray });

            if (res.status) {
                // Popup removed
            }
            else {
                // Popup removed
            }


            clearEntries()
            if (res.data) {
                res.data['customername'] = customerName
                res.data['paymentmode'] = payment
            }

            setProductId('')
            setMobileError('');
            setNameError('');
            setMessage('');
            setRefresh(false);

            navigate("/printbill", { state: { data: res.data, printStatus: true } })


            setTimeout(() => {
                window.print();
            }, 1000);
        }
    }

    const heading = () => {
        return (<Grid container style={{ marginTop: 5, fontSize: 17, fontWeight: 'bold', color: '#009432' }}>
            <Grid size={1}>Sn</Grid>
            <Grid size={3}>title</Grid>
            <Grid size={2}>price</Grid>
            <Grid size={2}>offer</Grid>
            <Grid size={2}>Qty</Grid>
            <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>Amount</Grid>
        </Grid>)

    }

    return (
        <div style={{ display: 'flex', width: 'auto', justifyContent:'space-around', margin: 10 }}>
            <div style={{ display: 'flex', width: '45%', height: 700, border: '1px solid black', padding: 5, flexDirection: 'column' }}>
                <ProductSearch />
            </div>

            <div style={{ position: 'relative', display: 'flex', width: '54%', height: 'auto', border: '1px solid black', padding: 5, flexDirection: 'column' }}>
                <div style={{ display: 'flex', margin: 8 }}>
                    <Grid container spacing={2}>
                        <Grid size={6}>
                            <TextField fullWidth value={mobileno} onKeyDown={checkMobileNumber} onChange={(e) => {
                                const value = e.target.value;
                                if (/^[0-9]*$/.test(value) && value.length <= 10) { setMobileno(value); setMobileError(value.length === 10 ? '' : 'Invalid mobile number'); setCustomerStatus(''); }
                            }}
                                error={Boolean(mobileError)}
                                helperText={mobileError} slotProps={{ htmlInput: { maxLength: 10, inputMode: 'numeric' } }} size="small" label="Mobile Number" />

                            <span style={{ fontSize: 15, fontWeight: 'bold', color: customerStatus == 'New Customer' ? 'green' : 'blue' }}>{customerStatus}</span>
                        </Grid>

                        <Grid size={6}>
                            <TextField fullWidth type="date" value={dob} onChange={(e) => setDob(e.target.value)} size="small" slotProps={{ inputLabel: { shrink: true } }} />
                        </Grid>

                        <Grid size={custStatus ? 11 : 12}>
                            <TextField fullWidth value={customerName} onChange={(e) => {
                                const value = e.target.value;
                                setCustomerName(e.target.value);

                                if (/^[0-9]+$/.test(customerName.trim())) {
                                    setNameError('Invalid customer name');
                                } else {
                                    setNameError('');
                                }
                            }}
                                onBlur={() => {
                                    if (/^[0-9]+$/.test(customerName.trim())) {
                                        setNameError('Invalid customer name');
                                    } else {
                                        setNameError('');
                                    }
                                }}
                                error={Boolean(nameError)}
                                helperText={nameError} size="small" label="Customer Name" />
                        </Grid>

                        {custStatus ?
                            <Grid size={1}>
                                <img onClick={handleEditCustomer} src='/edit.png' style={{ width: 40, cursor: 'pointer' }} />
                            </Grid> : <></>
                        }


                        <Grid size={8}>
                            <TextField onKeyDown={handleEnter} value={productId} onChange={(e) => setProductId(e.target.value)} size="small" fullWidth label="search Product id" />
                            <span style={{ fontSize: 10, color: 'red' }}>{message}</span>
                        </Grid >

                        <Grid size={4}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Payment Mode</InputLabel>
                                <Select
                                    labelId="demo-simple-select-label"
                                    id="demo-simple-select"
                                    value={payment}
                                    label="Payment Mode"
                                    onChange={(e) => setPayment(e.target.value)}
                                >
                                    <MenuItem value={"Cash"}>Cash</MenuItem>
                                    <MenuItem value={"UPI-Payment"}>UPI-Payment</MenuItem>
                                    <MenuItem value={"Cart-Payment"}>Cart-Payment</MenuItem>
                                </Select>
                            </FormControl>

                        </Grid>

                        <Grid size={12}>
                            <div>{heading()}</div>
                            <div><ListProductSale refresh={refresh} setRefresh={setRefresh} /></div>
                            <div><BillTotal /></div>
                        </Grid>
                    </Grid>
                </div>

                
                <div>
                    <BottomNavigation showLabels value={value} onChange={(event, newValue) => { setValue(newValue); }}
                        sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: '#d1ccc0', borderTop: '1px solid black' }} elevation={8}
                    >
                        <BottomNavigationAction onClick={handleBill} label="Print Invoice" icon={<PrintIcon />} />
                        <BottomNavigationAction onClick={() => navigate("/editbill")} label="Edit Invoice" icon={<ModeIcon />} />
                        <BottomNavigationAction onClick={() => navigate("/deletebill")} label="Delete Invoice" icon={<AutoDeleteIcon />} />
                        <BottomNavigationAction onClick={clearEntries} label="Cancel Invoice" icon={<CancelIcon />} />
                        <BottomNavigationAction onClick={nextBill} label="Next Invoice" icon={<NextPlanIcon />} />
                    </BottomNavigation>
                </div>

            </div>

        </div>
    );
}