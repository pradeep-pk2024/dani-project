import { Grid } from "@mui/material";
import { useLocation } from "react-router-dom";
import { toWords } from "number-to-words";
import { useEffect } from "react";

export default function PrintBill() {
    const location = useLocation();
    var item = location.state;

    var billdetail = item?.data?.billdetails || item?.billdetails;
    var printStatus = item?.printStatus;

    useEffect(() => {
        if (printStatus) {
            setTimeout(() => {
                window.print();
            }, 500);
        }
    }, [printStatus]);


    if (!billdetail || !billdetail.cart) {
        return <div>No Bill Data Found</div>;
    }

    var total_amount = billdetail?.cart?.reduce((t, item) => {
        var price = item?.offerprice > 0 ? item.offerprice : item.price;
        var amt = price * item?.qty ;
        return t + amt ;
    }, 0);

    var actual_amount = billdetail?.cart?.reduce((t, item) => {
        var price = item.price;
        var amt = price * item?.qty;
        return t + amt;
    }, 0);

    var gst_amount = billdetail?.cart?.reduce((t, item) => {
        var gst = item?.gst
        var price = item?.offerprice > 0 ? item.offerprice : item.price
        var amt = (price * item?.qty) * gst / 100
        return t + amt

    }, 0)

    var gst=gst_amount
    var savings = actual_amount - total_amount;
    var net_amount=total_amount+gst
    const amountInWords = toWords(Math.round(net_amount)).replace(/\b\w/g, char => char.toUpperCase()) + " Rupees Only";

    const fetchBillDetail = () => {
        return billdetail.cart.map((product, index) => {
            return (
                <div key={index} style={{ display: 'contents' }}>
                    <Grid size={1}>{index + 1}</Grid>
                    <Grid size={3}>{product.title}</Grid>
                    <Grid size={2.5}>{product.price}</Grid>
                    <Grid size={2.5}>{product.offerprice}</Grid>
                    <Grid size={1}>{product.qty}</Grid>
                    <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>
                        ₹{product?.offerprice > 0 ? (product.offerprice * product.qty).toFixed(2) : (product.price * product.qty).toFixed(2)}
                    </Grid>
                </div>
            );
        });
    };

    return (
        <div style={{ margin: 15, width: '300px',fontSize: 12 }}>
            <Grid container spacing={0.5}>
                <Grid size={12} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{ marginRight: 10 }}>
                            <img src='/logo.PNG' style={{ width: 30, borderRadius: 5 }} alt="Logo" />
                        </div>
                        <div style={{ fontSize: 20, fontWeight: 'bold' }}>Dani Veni Vici</div>
                    </div>
                    <div style={{ fontSize: 10, fontWeight: 'bold' }}>(GSTIN:94A5678989089Z0)</div>
                    <div style={{ fontSize: 10, fontWeight: 'bold' }}>(Contactno:+917737570262)</div>
                </Grid>

                <Grid size={2} style={{ fontSize: 13, fontWeight: 'bold' }}>Billno:</Grid>
                <Grid size={4} style={{ fontSize: 10, fontWeight: 'bold' }}>{item?.data?.billno}</Grid>

                <Grid size={2} style={{ fontSize: 13, fontWeight: 'bold' }}>Payment:</Grid>
                <Grid size={4} style={{ fontSize: 10, fontWeight: 'bold' }}>{item?.data?.paymentmode}</Grid>

                <Grid size={2} style={{ fontSize: 13, fontWeight: 'bold' }}>Date:</Grid>
                <Grid size={10} style={{ fontSize: 10, fontWeight: 'bold' }}>{billdetail?.billdate} {billdetail?.billtime}</Grid>

                <Grid size={3} style={{ fontSize: 13, fontWeight: 'bold' }}>Customer:</Grid>
                <Grid size={9} style={{ fontSize: 10, fontWeight: 'bold' }}>{billdetail?.customername}</Grid>

                <Grid size={12}>
                    <div style={{ width: '305px', height: 0.1, border: '0.5px solid #000' }}></div>
                </Grid>

                {/* Table Headers */}
                <Grid size={1} style={{fontWeight:'bold'}}>Sn</Grid>
                <Grid size={3} style={{fontWeight:'bold'}}>Desc.</Grid>
                <Grid size={2.5} style={{fontWeight:'bold'}}>Rate</Grid>
                <Grid size={2.5} style={{fontWeight:'bold'}}>Offer</Grid>
                <Grid size={1} style={{fontWeight:'bold'}}>Qty</Grid>
                <Grid size={2}  style={{ display: 'flex', justifyContent: 'right',fontWeight:'bold' }}>
                    Amount
                </Grid>

                <Grid size={12}>
                    <div style={{ width: '310px', height: 0.1, border: '0.5px solid #000' }}></div>
                </Grid>

                {fetchBillDetail()}

                <Grid size={12}>
                    <div style={{ width: '310px', height: 0.1, border: '0.5px solid #000' }}></div>
                </Grid>

                <Grid size={9} style={{ display: 'flex', justifyContent: 'right',fontWeight:'bold' }}>Total:</Grid>
                <Grid size={1}></Grid>
                <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>₹{total_amount.toFixed(2)}</Grid>

                <Grid size={9} style={{ display: 'flex', justifyContent: 'right',fontWeight:'bold' }}>GST:</Grid>
                <Grid size={1}></Grid>
                <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>₹{gst.toFixed(2)}</Grid>

                <Grid size={12}>
                    <div style={{ width: '310px', height: 'auto', border: '0.5px solid #000' }}></div>
                </Grid>

                <Grid size={9} style={{ display: 'flex', justifyContent: 'right',fontWeight:'bold' }}>Net amount:</Grid>
                <Grid size={1}></Grid>
                <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>₹{net_amount.toFixed(2)}</Grid>

                <Grid size={9} style={{ display: 'flex', justifyContent: 'right',fontWeight:'bold' }}>Savings:</Grid>
                <Grid size={1}></Grid>
                <Grid size={2} style={{ display: 'flex', justifyContent: 'right' }}>₹{savings.toFixed(2)}</Grid>

                <Grid size={12} style={{ fontSize: 15, display: 'flex', justifyContent: 'right', margin: 10 }}>
                    {amountInWords}
                </Grid>

                <Grid size={12} style={{ marginTop: 15 }}>
                    <div style={{ fontSize: 15 }}><b>Terms & Conditions</b></div>
                    <div style={{ fontSize: 12 }}>
                        <div> 1. Good once sold are not returnable.</div>
                        <div> 2. Please check your bill before leaving.</div>
                        <div> 3. Keep the bill for warranty claims.</div>
                        <div> 4. Warranty as per manufacturer policy.</div>
                        <div> 5. Refund as per store policy.</div>
                        <div> 6. Thank you for shopping with us!</div>
                    </div>
                </Grid>
            </Grid>

            
        </div>
    );
}