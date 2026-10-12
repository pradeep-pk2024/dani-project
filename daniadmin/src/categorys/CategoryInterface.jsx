import { useEffect, useState } from "react";
import { Grid, Paper, TextField, FormControl, InputLabel, Select, MenuItem, Button } from "@mui/material";
import Header from "../components/Header";
import FileUpload from "../components/FileUpload";
import { getData, postData } from "../services/FetchNodeServices";
import Swal from "sweetalert2";
import DisplayAllCategory from "./DisplayAllCategory";
import { useStyles } from "./CategoeryInterfaceCss";


export default function CategoryInterface() {

    const classes=useStyles()

    const [companyId, setCompanyId] = useState('');
    const [categoryName, setCategoryName] = useState('');
    const [icon, setIcon] = useState({ filename: '/logo.PNG', bytes: '' });
    const [errorMessages, setErrorMessages] = useState({});
    const [refresh, setRefresh] = useState(false);
    const [companyList, setCompanyList] = useState([]);
    const [loadingState, setLoadingState] = useState(false);

    const fetchAllcompanyList = async () => {
        var res = await getData('company/display_all_company');
        setCompanyList(res.data);
    };

    useEffect(function () {
        fetchAllcompanyList();
    }, []);

    const handleErrorMessage = (label, msg) => {
        setErrorMessages((prev) => ({ ...prev, [label]: msg }));
    };

    const handleSubmit = async () => {
        var error = false;

        if (!companyId || companyId === '') {
            handleErrorMessage("companyId", 'Please select a company...');
            error = true;
        }

        if (categoryName.length === 0) {
            handleErrorMessage("categoryName", 'Category Name should not be blank...');
            error = true;
        }

        if (icon.bytes === '') {
            handleErrorMessage("icon", 'Please upload category logo...');
            error = true;
        }

        if (!error) {
            var body = new FormData();
            body.append('companyid', companyId);
            body.append('categoryname', categoryName);
            body.append('icon', icon.bytes);

            var response = await postData('category/submit_new_category', body);

            if (response.status) {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
                clearAll();
                setRefresh(!refresh);
            } else {
                Swal.fire({
                    position: "top-end",
                    icon: "error",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
            }
        }
    };

    const clearAll = () => {
        setCompanyId('');
        setCategoryName('');
        setIcon({ filename: '/logo.PNG', bytes: '' });
        setErrorMessages({});
    };

    const fillCompanyList = () => {
        return companyList.map((item) => {
            return <MenuItem key={item.companyid} value={item.companyid}>{item.companyname}</MenuItem>;
        });
    };

    const categoryForm = () => {
        return (
            <Paper elevation={2} className={classes.elev}>
                <Grid container spacing={2}>
                    <Grid size={12}>
                        <FormControl fullWidth size="small" error={!!errorMessages.companyId}>
                            <InputLabel>Company</InputLabel>
                            <Select label="Company" value={companyId} helperText={errorMessages.companyId} onChange={(e) => setCompanyId(e.target.value)} onFocus={() => handleErrorMessage('companyId', '')} >
                                <MenuItem value="">Select Company</MenuItem>
                                {fillCompanyList()}
                            </Select>
                            {errorMessages.companyId && (
                                <div className={classes.error}>
                                    {errorMessages.companyId}
                                </div>
                            )}
                        </FormControl>
                    </Grid>

                    <Grid size={12}>
                        <TextField
                            error={!!errorMessages.categoryName}
                            helperText={errorMessages.categoryName}
                            onFocus={() => handleErrorMessage('categoryName', '')}
                            value={categoryName}
                            fullWidth
                            size="small"
                            label="Category Name"
                            onChange={(e) => setCategoryName(e.target.value)}
                        />
                    </Grid>

                    <Grid size={4} className={classes.title}>
                        <FileUpload title={"Upload File"} file={icon} setfile={setIcon} setErrorMessages={setErrorMessages} />
                        {errorMessages?.icon && (
                            <div  className={classes.icon}> 
                                {errorMessages.icon}
                            </div>
                        )}
                    </Grid>

                    <Grid  size={4} className={classes.submit}>
                        <Button style={{ width: '70%' }} variant="contained" onClick={handleSubmit} loading={loadingState} loadingPosition="start">Submit</Button>
                    </Grid>

                    <Grid size={4} className={classes.reset}>
                        <Button style={{ width: '70%' }} onClick={clearAll} variant="contained">Reset</Button>
                    </Grid>
                </Grid>
            </Paper>
        );
    };

    return (<div className={classes.root}>
        <Paper className={classes.box}>
            <div className={classes.abox}>
                <Grid container spacing={2} className={classes.spac}> 
                    <Grid size={12}  className={classes.spacing}>                         <Header title="Category Interface" />
                    </Grid>
                    <Grid size={12}  style={{ width: '98.8%' }}>
                        {categoryForm()}
                    </Grid>
                    <Grid size={12}  className={classes.display}>
                        <DisplayAllCategory setRefresh={setRefresh} refresh={refresh} />
                    </Grid>
                </Grid>
            </div>
        </Paper>
        </div>
    );
}