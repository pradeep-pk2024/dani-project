import { TextField, Grid, Button } from "@mui/material";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { postData } from "../services/FetchNodeServices";
import { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import DeleteIcon from "@mui/icons-material/Delete";
import FirstPageIcon from "@mui/icons-material/FirstPage";

export default function DeleteBill() {

    const [billno, setBillno] = useState("");
    const [billData, setBillData] = useState(null);
    const [message, setMessage] = useState("");
    const [value, setValue] = useState(0);

    const navigate = useNavigate();

    const searchBillByNo = async (billNumber = billno) => {

        if (typeof billNumber === "object") {
            billNumber = billno;
        }

        const searchValue = String(billNumber).trim();

        if (searchValue === "") {
            setMessage("Please enter bill number");
            setBillData(null);
            return;
        }

        setBillno(searchValue);
        setMessage("");

        try {
            const response = await postData(
                "searchproduct/search_bill",
                {
                    searchtype: "billno",
                    searchvalue: searchValue
                }
            );

            console.log("SEARCH BILL RESPONSE:", response);

            if (response && response.status === true) {
                setBillData({
                    bill: response.data.bill,
                    cart: response.data.cart || []
                });

                setMessage("");
            }
            else {
                setBillData(null);
                setMessage(response.message || "Bill Not Found");
            }
        }
        catch (error) {
            console.error("Search bill error:", error);
            setBillData(null);
            setMessage("Unable to load bill. Please try again.");
        }
    };

    function handleEnter(e) {
        if (e.key === "Enter") {
            searchBillByNo(billno);
        }
    }


    const handleDeleteBill = async () => {

        if (!billData) {
            setMessage("Please Search Bill First");
            return;
        }

        const confirmDelete = await Swal.fire({
            title: "Are you sure?",
            text: "Bill No " + billData.bill.billno + " will be deleted permanently.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, Delete Bill"
        });

        if (!confirmDelete.isConfirmed) {
            return;
        }

        try {
            const response = await postData(
                "searchproduct/delete_bill",
                {
                    billno: billData.bill.billno
                }
            );

            console.log("DELETE BILL RESPONSE:", response);

            if (response && response.status === true) {
                await Swal.fire({
                    icon: "success",
                    title: response.message || "Bill Deleted Successfully"
                });

                setBillData(null);
                setBillno("");
                setMessage("");
            }
            else {
                Swal.fire({
                    icon: "error",
                    title: response.message || "Unable To Delete Bill"
                });
            }
        }
        catch (error) {
            console.error("Delete bill error:", error);

            Swal.fire({
                icon: "error",
                title: "Unable to delete bill. Please try again."
            });
        }
    };



    const heading = () => {
        return (
            <Grid container style={{ marginTop: 5, fontSize: 18, fontWeight: "bold", color: "#009432" }}>
                <Grid size={1}>Sn</Grid>
                <Grid size={3}>Title</Grid>
                <Grid size={2}>Price</Grid>
                <Grid size={2}>Offer</Grid>
                <Grid size={2}>Qty</Grid>
                <Grid size={2}
                    style={{ display: "flex", justifyContent: "right" }}>
                    Amount
                </Grid>
            </Grid>
        );
    };


    const showBillDetails = () => {

        if (!billData) return null;

        return (
            <div style={{ marginTop: 15 }}>

                <div
                    style={{ fontSize: 15, fontWeight: "bold", marginBottom: 5 }}>
                    Bill No: {billData.bill.billno}
                </div>

                <div
                    style={{ fontSize: 13, marginBottom: 10 }} >
                    Date: {billData.bill.billdate} {billData.bill.billtime}
                </div>

                {heading()}

                {billData.cart.map((item, i) => (
                    <Grid container key={i} style={{ marginTop: 5, alignItems: "center", fontSize: 15 }}>
                        <Grid size={1}>{i + 1}</Grid>
                        <Grid size={3}>{item.title}</Grid>
                        <Grid size={2}>
                            {Number(item.price || 0).toFixed(2)}
                        </Grid>
                        <Grid size={2}>
                            {Number(item.offerprice || 0).toFixed(2)}
                        </Grid>
                        <Grid size={2}>
                            {item.qty}
                        </Grid>
                        <Grid size={2} style={{ display: "flex", justifyContent: "right" }}>
                            {Number(item.amount || 0).toFixed(2)}
                        </Grid>
                    </Grid>
                ))}
                <div
                    style={{ marginTop: 10, fontSize: 15, fontWeight: "bold", display: "flex", justifyContent: "right" }} >
                    Total: ₹
                    {billData.cart
                        .reduce((total, item) => {
                            return total + Number(item.amount || 0);
                        }, 0)
                        .toFixed(2)}
                </div>
            </div>
        );
    };


    return (
        <div
            style={{
                display: "flex",
                width: "90%",
                justifyContent: "center",
                margin: 10
            }}
        >
            <div
                style={{
                    display: "flex",
                    width: "60%",
                    minHeight: 700,
                    border: "1px solid black",
                    padding: 10,
                    flexDirection: "column",
                    position: "relative"
                }}
            >
                <Grid container spacing={2}>


                    <Grid size={9}>
                        <TextField fullWidth value={billno || ""} onKeyDown={handleEnter} onChange={(e) => {
                                const inputValue = e.target.value;

                                if (/^[0-9]*$/.test(inputValue)) {
                                    setBillno(inputValue);
                                    setMessage("");
                                }
                            }}
                            size="small"
                            label="Enter Bill No"
                            slotProps={{
                                htmlInput: {
                                    inputMode: "numeric"
                                }
                            }}
                        />

                        <span
                            style={{
                                fontSize: 10,
                                color: "red"
                            }}
                        >
                            {message}
                        </span>
                    </Grid>

                    <Grid size={3}>
                        <Button fullWidth variant="contained" onClick={() => searchBillByNo(billno)} style={{ height: 40 }}> Search Bill </Button>
                    </Grid>

                    <Grid size={12}>
                        {showBillDetails()}
                    </Grid>

                    {/* BOTTOM NAVIGATION */}

                    {billData ? (
                        <Grid size={12}>
                            <div>
                                <BottomNavigation
                                    showLabels
                                    value={value}
                                    onChange={(event, newValue) => {
                                        setValue(newValue);
                                    }}
                                    sx={{
                                        position: "absolute",
                                        bottom: 0,
                                        width: "100%",
                                        left: 0,
                                        marginBottom: 0,
                                        background: "#d1ccc0",
                                        borderTop: "2px solid black"
                                    }} elevation={8}>
                                    <BottomNavigationAction onClick={handleDeleteBill} label="Delete Invoice" icon={<DeleteIcon />} />
                                    <BottomNavigationAction onClick={() => navigate("/billing")} label="Billing Invoice" icon={<FirstPageIcon />} />
                                </BottomNavigation>
                            </div>
                        </Grid>
                    ) : (
                        <></>
                    )}

                </Grid>
            </div>
        </div>
    );
}