import { TextField, Grid, Button } from "@mui/material";
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { postData } from "../services/FetchNodeServices";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PlusMinus from "../components/PlusMinus";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import UpdateIcon from '@mui/icons-material/Update';
import FirstPageIcon from '@mui/icons-material/FirstPage';


export default function EditBill() {
    const [billno, setBillno] = useState('');
    const [billData, setBillData] = useState(null);
    const [message, setMessage] = useState('');
    const [value, setValue] = useState(0);

    const navigate = useNavigate();

    const [searchParams] = useSearchParams();

    useEffect(() => {
        const initialBillNo = searchParams.get("billno");

        if (initialBillNo && /^[0-9]+$/.test(initialBillNo)) {
            searchBillByNo(initialBillNo);
        }
    }, []);



    const searchBillByNo = async (billNumber = billno) => {

        if (typeof billNumber === 'object') {
            billNumber = billno;
        }

        const searchValue = String(billNumber).trim();

        if (searchValue === '') {
            setMessage('Please enter bill number');
            setBillData(null);
            return;
        }

        setBillno(searchValue);
        setMessage('');

        try {
            const response = await postData(
                'searchproduct/search_bill_by_no',
                { billno: searchValue }
            );

            if (response.status == 1) {
                const cleanCart = response.data.cart.map((item) => ({
                    ...item,
                    qty: parseInt(item.qty) || 1
                }));

                setBillData({
                    ...response.data,
                    cart: cleanCart
                });

                setMessage('');
            } else {
                setBillData(null);
                setMessage(response.message || 'Bill Not Found');
            }
        } catch (error) {
            console.error('Search bill error:', error);
            setBillData(null);
            setMessage('Unable to load bill. Please try again.');
        }
    };

    function handleEnter(e) {
        if (e.key == "Enter") {
            searchBillByNo(billno);
        }
    }

    const handleQtyChange = (value, index) => {
        if (!billData) return;

        var updatedCart = [...billData.cart];

        if (value === 0) {
            updatedCart.splice(index, 1);
        } else {
            updatedCart[index].qty = value;
            var price = updatedCart[index].offerprice > 0 ? updatedCart[index].offerprice : updatedCart[index].price;
            updatedCart[index].amount = price * value;
        }

        setBillData({ ...billData, cart: updatedCart });
    };

    const handleUpdateBill = async () => {
        if (!billData) return;

        var response = await postData('searchproduct/update_bill', {
            billno: billData.bill.billno,
            cart: billData.cart
        });

        if (response.status) {
            Swal.fire({ icon: 'success', title: response.message || 'Bill Updated Successfully' });
            searchBillByNo(billData.bill.billno);
        } else {
            Swal.fire({ icon: 'error', title: response.message || 'Failed to update' });
        }
    };

    const heading = () => {
        return (<Grid container style={{ marginTop: 5, fontSize: 18, fontWeight: 'bold', color: '#009432' }}>
            <Grid size={1}>Sn</Grid>
            <Grid size={3}>Title</Grid>
            <Grid size={2}>Price</Grid>
            <Grid size={2}>Offer</Grid>
            <Grid size={2}>Qty</Grid>
            <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>Amount</Grid>
        </Grid>)
    }

    const showBillDetails = () => {
        if (!billData) return null;

        return (
            <div style={{ marginTop: 15 }}>
                <div style={{ fontSize: 15, fontWeight: 'bold', marginBottom: 5 }}> Bill No: {billData.bill.billno} </div>
                <div style={{ fontSize: 13, marginBottom: 10 }}> Date: {billData.bill.billdate} {billData.bill.billtime} </div>

                {heading()}
                {billData.cart.map((item, i) => {
                    return (
                        <Grid container key={i} style={{ marginTop: 5, alignItems: 'center', fontSize: 15 }}>
                            <Grid size={1}>{i + 1}</Grid>
                            <Grid size={3}>{item.title}</Grid>
                            <Grid size={2}>{Number(item.price || 0).toFixed(2)}</Grid>
                            <Grid size={2}>{Number(item.offerprice || 0).toFixed(2)}</Grid>

                            <Grid size={2}>
                                <PlusMinus qty={item.qty} onChange={(value) => handleQtyChange(value, i)} />
                            </Grid>

                            <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>
                                {Number(item.amount || 0).toFixed(2)}
                            </Grid>
                        </Grid>
                    )
                })}

                <div style={{ marginTop: 10, fontSize: 15, fontWeight: 'bold', display: 'flex', justifyContent: 'right' }}>
                    Total: ₹{billData.cart.reduce((t, item) => t + Number(item.amount || 0), 0).toFixed(2)}
                </div>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', width: '90%', justifyContent: 'center', margin: 10 }}>
            <div style={{ display: 'flex', width: '60%', height: 700, border: '1px solid black', padding: 10, flexDirection: 'column' }}>
                <Grid container spacing={2}>
                    <Grid size={9}>
                        <TextField fullWidth value={billno || ""} onKeyDown={handleEnter} onChange={(e) => {
                            const value = e.target.value;

                            if (/^[0-9]*$/.test(value)) {
                                setBillno(value);
                                setMessage('');
                            }
                        }}
                            size="small" label="Enter Bill No" slotProps={{ htmlInput: { inputMode: 'numeric' } }}
                        />
                        <span style={{ fontSize: 10, color: 'red' }}>{message}</span>
                    </Grid>
                    <Grid size={3}>
                        <Button fullWidth variant="contained" onClick={() => searchBillByNo(billno)} style={{ height: 40 }} > Search Bill </Button>
                    </Grid>

                    <Grid size={12}>
                        {showBillDetails()}
                    </Grid>


                    {billData ? (
                        <Grid size={12}>
                            <div>
                                <BottomNavigation showLabels value={value} onChange={(event, newValue) => { setValue(newValue); }}
                                    sx={{ position: 'absolute', bottom: 0, width:829,marginLeft:-1.3,marginBottom:3.5, background: '#d1ccc0', borderTop: '2px solid black' }} elevation={8}>
                                    <BottomNavigationAction onClick={handleUpdateBill} label="Update Invoice" icon={<UpdateIcon />} />
                                   <BottomNavigationAction onClick={() => navigate("/billing")} label="Billing Invoice" icon={< FirstPageIcon />} />
                               </BottomNavigation>
                          </div>
                        </Grid>
                    ) : <></>}
                </Grid>        
            </div>           
        </div>
    );
}