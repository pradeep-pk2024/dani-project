import { useEffect, useState } from "react";
import { Grid, Paper, TextField, FormControl, InputLabel, Select, MenuItem, Button } from "@mui/material";
import Header from "../components/Header";
import FileUpload from "../components/FileUpload";
import { getData, postData } from "../services/FetchNodeServices";
import Swal from "sweetalert2";
import DisplayAllSubcategory from "./DisplayAllSubcategory";

export default function SubcategoryInterface() {
    const [companyId, setCompanyId] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [subcategoryName, setSubcategoryName] = useState('');
    const [icon, setIcon] = useState({ filename: '/logo.PNG', bytes: '' });
    const [errorMessages, setErrorMessages] = useState({});
    const [refresh, setRefresh] = useState(false);
    const [companyList, setCompanyList] = useState([]);
    const [categoryList, setCategoryList] = useState([]);
    const [loadingState, setLoadingState] = useState(false);


    const fetchAllcompanyList = async () => {
        var res = await getData('company/display_all_company');
        setCompanyList(res.data);
    };

    const fetchAllCategoryList = async (cid) => {
        var res = await postData('category/display_all_category_by_companyid',{companyid:cid});
        setCategoryList(res.data);
    };

    useEffect(function() {
        fetchAllcompanyList()
    }, []);

    const handleErrorMessage = (label, msg) => {
        setErrorMessages((prev) => ({ ...prev, [label]: msg }));
    };

    const handleSubmit=async()=>{
        var error=false;

        if (!companyId || companyId === '') {
            handleErrorMessage("companyId", 'Please select a company...');
            error=true;
        }

        if (!categoryId || categoryId === '') {
            handleErrorMessage("categoryId", 'Please select a category...');
            error=true;
        }

        if (subcategoryName.length === 0) {
            handleErrorMessage("subcategoryName", 'Subcategory Name should not be blank...');
            error=true;
        }

        if (icon.bytes === '') {
            handleErrorMessage("icon", 'Please upload subcategory logo...');
            error=true;
        }

        if (!error) {
            var body=new FormData();
            body.append('companyid', companyId);
            body.append('categoryid', categoryId);
            body.append('subcategoryname', subcategoryName);
            body.append('icon', icon.bytes);

            var response=await postData('subcategory/submit_new_subcategory', body);

            if (response.status) {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
                clearAll();
            } else {
                Swal.fire({
                    position: "top-end",
                    icon: "error",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
            }
            setRefresh(!refresh);
        }
    };

    const clearAll=()=>{
        setCompanyId('');
        setCategoryId('');
        setSubcategoryName('');
        setIcon({ filename: '/logo.PNG', bytes: '' });
        setErrorMessages({});
    };

    const fillCompanyList=()=>{
        return companyList.map((item) => {
            return <MenuItem key={item.companyid} value={item.companyid}>{item.companyname}</MenuItem>;
        });
    };

    const fillCategoryList=()=>{
        return categoryList.map((item) => {
            return <MenuItem key={item.categoryid} value={item.categoryid}>{item.categoryname}</MenuItem>;
        });
    };

    const handleCompanyChange=(cid)=>{
        setCompanyId(cid)
        fetchAllCategoryList(cid)

    }

    const subcategoryForm=()=>{
        return (
            <Paper elevation={2} style={{ width: '100%', height: 'auto', padding: 5 }}>
                <Grid container spacing={2}>
                    <Grid size={12}>
                        <FormControl fullWidth size="small" error={!!errorMessages.companyId}>
                            <InputLabel>Company</InputLabel>
                            <Select label="Company" value={companyId} onChange={(e) => handleCompanyChange(e.target.value)}  helperText={errorMessages.companyId} onFocus={() => handleErrorMessage('companyId', '')}>
                                <MenuItem value="">Select Company</MenuItem>
                                {fillCompanyList()}
                            </Select>
                            {errorMessages.companyId && (
                                <div style={{ color: '#d32f2f', fontSize: '0.75rem', marginTop: '3px' }}>
                                    {errorMessages.companyId}
                                </div>
                            )}
                        </FormControl>
                    </Grid>

                    <Grid size={12}>
                        <FormControl fullWidth size="small" error={!!errorMessages.categoryId}>
                            <InputLabel>Category</InputLabel>
                            <Select label="Category" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} helperText={errorMessages.categoryId} onFocus={() => handleErrorMessage('categoryId', '')}>
                                <MenuItem value="">Select Category</MenuItem>
                                {fillCategoryList()}
                            </Select>
                            {errorMessages.categoryId && (
                                <div style={{ color: '#d32f2f', fontSize: '0.75rem', marginTop: '3px' }}>
                                    {errorMessages.categoryId}
                                </div>
                            )}
                        </FormControl>
                    </Grid>

                    <Grid size={12}>
                        <TextField
                            error={!!errorMessages.subcategoryName}
                            helperText={errorMessages.subcategoryName}
                            onFocus={() => handleErrorMessage('subcategoryName', '')}
                            value={subcategoryName}
                            fullWidth
                            size="small"
                            label="Subcategory Name"
                            onChange={(e) => setSubcategoryName(e.target.value)}
                        />
                    </Grid>

                    <Grid size={4} style={{ display: 'flex', flexDirection: 'column' }}>
                        <FileUpload title={"Upload File"} file={icon} setfile={setIcon} setErrorMessages={setErrorMessages} />
                        {errorMessages?.icon && (
                            <div style={{ color: '#d32f2f', fontSize: '0.75rem', marginTop: '3px' }}>
                                {errorMessages.icon}
                            </div>
                        )}
                    </Grid>

                    <Grid size={4} style={{ display: 'flex', justifyContent: 'center' }}>
                        <Button style={{ width: '70%' }} variant="contained" onClick={handleSubmit} loading={loadingState} loadingPosition="start">Submit</Button>
                    </Grid>

                    <Grid size={4} style={{ display: 'flex', justifyContent: 'center' }}>
                        <Button style={{ width: '70%' }} onClick={clearAll} variant="contained">Reset</Button>
                    </Grid>
                </Grid>
            </Paper>
        );
    };

    return (<div style={{display: 'flex', width:'auto', height:'auto', alignSelf:'center'}}>
        <Paper style={{ display: 'flex', margin: 20, width: 'auto' }}>
            <div style={{ display: 'flex', borderRadius: 10, width: '100%', height: 'auto', margin: 10, justifyContent: 'center', flexDirection: 'column' }}>
                <Grid container spacing={2} style={{ width: '99.8%' }}>
                    <Grid size={12} style={{ width: '100%' }}>
                        <Header title="Subcategory Interface" />
                    </Grid>
                    <Grid size={12} style={{ width: '98.9%' }}>
                        {subcategoryForm()}
                    </Grid>
                    <Grid size={12} style={{ width: '100%' }}>
                        <DisplayAllSubcategory setRefresh={setRefresh} refresh={refresh} />
                    </Grid>
                </Grid>
            </div>
        </Paper>
        </div>
    );
}