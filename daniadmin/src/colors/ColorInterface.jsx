import { useEffect, useState } from "react";
import { Grid, Paper, TextField, FormControl, InputLabel, Select, MenuItem, Button } from "@mui/material";
import Header from "../components/Header";
import { getData, postData } from "../services/FetchNodeServices";
import Swal from "sweetalert2";
import DisplayAllColor from "./DisplayAllColor";

export default function ColorInterface() {
    const [companyId, setCompanyId] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [subcategoryId, setSubcategoryId] = useState('')
    const [colorName, setColorName] = useState('')
    const [errorMessages, setErrorMessages] = useState({})
    const [refresh, setRefresh] = useState(false)
    const [companyList, setCompanyList] = useState([])
    const [categoryList, setCategoryList] = useState([])
    const [subcategoryList, setSubcategoryList] = useState([])
    const [loadingState, setLoadingState] = useState(false)


    const fetchAllcompanyList = async () => {
        var res = await getData('company/display_all_company')
        setCompanyList(res.data)
    }

    const fetchAllCategoryList = async (cid) => {
        var res = await postData('category/display_all_category_by_companyid', { companyid: cid })
        setCategoryList(res.data)
    }

    const fetchAllSubcategoryByCategory = async (cid) => {
        var res = await postData('subcategory/display_all_subcategory_by_categoryid', { categoryid: cid })
        setSubcategoryList(res.data)
    }

    useEffect(() => {
        fetchAllcompanyList()
    }, [])

    const fillCompanyList = () => {
        return companyList.map((item) => {
            return <MenuItem key={item.companyid} value={item.companyid}>{item.companyname}</MenuItem>
        })
    }

    const fillCategoryList = () => {
        return categoryList.map((item) => {
            return <MenuItem key={item.categoryid} value={item.categoryid}>{item.categoryname}</MenuItem>
        })
    }

    const fillSubcategoryList = () => {
        return subcategoryList.map((item) => {
            return <MenuItem key={item.subcategoryid} value={item.subcategoryid}>{item.subcategoryname}</MenuItem>
        })
    }

    const handleErrorMessage = (label, msg) => {
        setErrorMessages((prev) => ({ ...prev, [label]: msg }))
    }

    const clearAll = () => {
        setCompanyId('')
        setCategoryId('')
        setSubcategoryId('')
        setColorName('')
        setErrorMessages({})
    }

    const handleCompanyChange = (cid) => {
        setCompanyId(cid)
        setCategoryId('')
        setSubcategoryId('')
        setCategoryList([])
        setSubcategoryList([])
        fetchAllCategoryList(cid)
    };

    const handleSubmit = async () => {
        
        var error = false

        if (!companyId || companyId === '') {
            handleErrorMessage("companyId", 'Please select a company...')
            error = true
        }

        if (!categoryId || categoryId === '') {
            handleErrorMessage("categoryId", 'Please select a category...')
            error = true
        }

        if (!subcategoryId || subcategoryId === '') {
            handleErrorMessage("subcategoryId", 'Please select a subcategory...')
            error = true
        }

        if (colorName.length === 0) {
            handleErrorMessage("colorName", 'Color Name should not be blank...')
            error = true
        }

        if (error) {
            return
        }



        var body = {
            'companyid': companyId,
            'categoryid': categoryId,
            'subcategoryid': subcategoryId,
            'color': colorName
        }

        var response = await postData('color/submit_new_color', body)

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            })
            clearAll();
            setRefresh(!refresh);
        } else {
            Swal.fire({
                position: "top-end",
                icon: "error",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            })
        }
    }

    const handleCategoryChange = (cid) => {
        setCategoryId(cid)
        setSubcategoryId('')
        setSubcategoryList([])
        fetchAllSubcategoryByCategory(cid);

    }


    const colorForm = () => {
        return (
            <Paper elevation={2} style={{ width: '100%', height: 'auto', padding: 5 }}>
                <Grid container spacing={2}>

                    <Grid size={12}>
                        <FormControl fullWidth size="small" error={!!errorMessages.companyId}>
                            <InputLabel>Company</InputLabel>
                            <Select label="Company" value={companyId} onChange={(e) => handleCompanyChange(e.target.value)} onFocus={() => handleErrorMessage('companyId', '')}>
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
                            <Select label="Category" value={categoryId} onChange={(e) => handleCategoryChange(e.target.value)} onFocus={() => handleErrorMessage('categoryId', '')}>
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
                        <FormControl fullWidth size="small" error={!!errorMessages.subcategoryId}>
                            <InputLabel>Subcategory</InputLabel>
                            <Select label="Subcategory" value={subcategoryId} onChange={(e) => setSubcategoryId(e.target.value)} onFocus={() => handleErrorMessage('subcategoryId', '')}>
                                <MenuItem value="">Select Subcategory</MenuItem>
                                {fillSubcategoryList()}
                            </Select>
                            {errorMessages.subcategoryId && (
                                <div style={{ color: '#d32f2f', fontSize: '0.75rem', marginTop: '3px' }}>
                                    {errorMessages.subcategoryId}
                                </div>
                            )}
                        </FormControl>
                    </Grid>


                    <Grid size={12}>
                        <TextField
                            error={!!errorMessages.colorName}
                            helperText={errorMessages.colorName}
                            onFocus={() => handleErrorMessage('colorName', '')}
                            value={colorName}
                            fullWidth
                            size="small"
                            label="Color Name"
                            onChange={(e) => setColorName(e.target.value)}
                        />
                    </Grid>


                    <Grid size={6} style={{ display: 'flex', justifyContent: 'center' }}>
                        <Button style={{ width: '70%' }} variant="contained" onClick={handleSubmit} loading={loadingState} loadingPosition="start">Submit</Button>
                    </Grid>
                    <Grid size={6} style={{ display: 'flex', justifyContent: 'center' }}>
                        <Button style={{ width: '70%' }} onClick={clearAll} variant="contained">Reset</Button>
                    </Grid>
                </Grid>
            </Paper>
        )
    }

    return (<div style={{display: 'flex', width:'auto', height:'auto', alignSelf:'center'}}>
        <Paper style={{ display: 'flex', margin: 20, width: 'auto' }}>
            <div style={{ display: 'flex', borderRadius: 10, width: '100%', height: 'auto', margin: 10, justifyContent: 'center', flexDirection: 'column' }}>
                <Grid container spacing={2} style={{ width: '99.8%' }}>
                    <Grid size={12} style={{ width: '100%' }}>
                        <Header title="Color Interface" />
                    </Grid>
                    <Grid size={12} style={{ width: '99%' }}>
                        {colorForm()}
                    </Grid>
                    <Grid size={12} style={{ width: '100%' }}>
                        <DisplayAllColor refresh={refresh} />
                    </Grid>
                </Grid>
            </div>
        </Paper>
        </div>
    )
}