import { useEffect, useState } from "react";
import { Grid, Paper, TextField, FormControl, InputLabel, Select, MenuItem, Button } from "@mui/material";
import Header from "../components/Header";
import FileUpload from "../components/FileUpload";
import { getData, postData } from "../services/FetchNodeServices";
import Swal from "sweetalert2";
import DisplayAllProduct from "./DisplayAllProduct";
import { Menu } from "@mui/icons-material";

export default function ProductInterface() {
    const [companyId, setCompanyId] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [subcategoryId, setSubcategoryId] = useState('')
    const [colorId, setColorId] = useState('')
    const [size, setSize] = useState('')
    const [dimension, setDimension] = useState('')
    const [title, setTitle] = useState('')
    const [gender, setGender] = useState('')
    const [price, setPrice] = useState('')
    const [gst, setGst] = useState('')
    const [offerPrice, setOfferPrice] = useState('')
    const [description, setDescription] = useState('')
    const [rating, setRating] = useState('0')
    const [picture, setPicture] = useState({ filename: '/logo.PNG', bytes: '' })
    const [errorMessages, setErrorMessages] = useState({})
    const [refresh, setRefresh] = useState(false)


    const [companyList, setCompanyList] = useState([])
    const [categoryList, setCategoryList] = useState([])
    const [subcategoryList, setSubcategoryList] = useState([])
    const [colorList, setColorList] = useState([])

    //**************Fetch Functions*********//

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

    const fetchAllColorBySubcategory = async (sid) => {
        var res = await postData('color/display_all_color_by_subcategoryid', { subcategoryid: sid })
        setColorList(res.data)
    }

    useEffect(() => {
        fetchAllcompanyList()
    }, [])

    //********** Fill Functions **********//

    const fillCompanyList = () => {
        return companyList.map((item) => (
            <MenuItem key={item.companyid} value={item.companyid}>{item.companyname}</MenuItem>
        ))
    }

    const fillCategoryList = () => {
        return categoryList.map((item) => (
            <MenuItem key={item.categoryid} value={item.categoryid}>{item.categoryname}</MenuItem>
        ))
    }

    const fillSubcategoryList = () => {
        return subcategoryList.map((item) => (
            <MenuItem key={item.subcategoryid} value={item.subcategoryid}>{item.subcategoryname}</MenuItem>
        ))
    }

    const fillColorList = () => {
        return colorList.map((item) => (
            <MenuItem key={item.colorid} value={item.colorid}>{item.color}</MenuItem>
        ))
    }

    const handleCompanyChange = (cid) => {
        setCompanyId(cid)
        setCategoryId('')
        setSubcategoryId('')
        setColorId('')
        setCategoryList([])
        setSubcategoryList([])
        setColorList([])
        fetchAllCategoryList(cid)
    }

    const handleCategoryChange = (cid) => {
        setCategoryId(cid)
        setSubcategoryId('')
        setColorId('')
        setSubcategoryList([])
        setColorList([])
        fetchAllSubcategoryByCategory(cid)
    }

    const handleSubcategoryChange = (sid) => {
        setSubcategoryId(sid)
        setColorId('')
        setColorList([])
        fetchAllColorBySubcategory(sid)
    }

    const handleErrorMessage = (label, msg) => {
        setErrorMessages((prev) => ({ ...prev, [label]: msg }))
    }

    const clearAll = () => {
        setCompanyId('')
        setCategoryId('')
        setSubcategoryId('')
        setColorId('')
        setSize('')
        setDimension('')
        setTitle('')
        setGender('')
        setPrice('')
        setOfferPrice('')
        setDescription('')
        setGst('')
        setPicture({ filename: '/logo.PNG', bytes: '' })
        setErrorMessages({})
    }

    const handleSubmit = async () => {
        var error = false
        if (!companyId) {
            handleErrorMessage("companyId", 'Please select a company...')
            error = true
        }
        if (!categoryId) {
            handleErrorMessage("categoryId", 'Please select a category...')
            error = true
        }
        if (!subcategoryId) {
            handleErrorMessage("subcategoryId", 'Please select a subcategory...')
            error = true
        }
        if (!colorId) {
            handleErrorMessage("colorId", 'Please select a color...')
            error = true
        }
        if (!title || title.length === 0) {
            handleErrorMessage("title", 'Title should not be blank...')
            error = true
        }
        if (!price || price.length === 0) {
            handleErrorMessage("price", 'Price should not be blank...')
            error = true
        }

        if (error) return

        var body = new FormData()
        body.append('companyid', companyId)
        body.append('categoryid', categoryId)
        body.append('subcategoryid', subcategoryId)
        body.append('colorid', colorId)
        body.append('size', size)
        body.append('dimension', dimension)
        body.append('title', title)
        body.append('gender', gender)
        body.append('price', price)
        body.append('offerprice', offerPrice)
        body.append('description', description)
        body.append('rating', rating)
        body.append('gst', Number(gst) || 0)
        body.append('picture', picture.bytes)

        var response = await postData('product/submit_new_product', body)

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            })
            clearAll();
            setRefresh(!refresh)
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
    //********productForm*********//

    const productForm = () => {
        return (<Paper elevation={3} style={{ width: '100%', height: 'auto', padding: 5 }}>
            <Grid container spacing={2}>
                <Grid size={4}>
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


                <Grid size={4}>
                    <FormControl fullWidth size="small" error={!!errorMessages.categoryId}>
                        <InputLabel>Category</InputLabel>
                        <Select label="Category" value={categoryId} onChange={(e) => handleCategoryChange(e.target.value)} onFocus={() => handleErrorMessage('categoryId', '')} >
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

                <Grid size={4}>
                    <FormControl fullWidth size="small" error={!!errorMessages.subcategoryId}>
                        <InputLabel>Subcategory</InputLabel>
                        <Select label="Subcategory" value={subcategoryId} onChange={(e) => handleSubcategoryChange(e.target.value)} onFocus={() => handleErrorMessage('subcategoryId', '')} >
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

                <Grid size={4}>
                    <FormControl fullWidth size="small" error={!!errorMessages.colorId}>
                        <InputLabel>Color</InputLabel>
                        <Select label="Color" value={colorId} onChange={(e) => setColorId(e.target.value)} onFocus={() => handleErrorMessage('colorId', '')} >
                            <MenuItem value="">Select Color</MenuItem>
                            {fillColorList()}
                        </Select>
                        {errorMessages.colorId && (
                            <div style={{ color: '#d32f2f', fontSize: '0.75rem', marginTop: '3px' }}>
                                {errorMessages.colorId}
                            </div>
                        )}
                    </FormControl>
                </Grid>

                <Grid size={4}>
                    <TextField fullWidth size="small" label="Size" value={size} onChange={(e) => setSize(e.target.value)} />
                </Grid>

                <Grid size={4}>
                    <TextField fullWidth size="small" label="Dimension" value={dimension} onChange={(e) => setDimension(e.target.value)} />
                </Grid>

                <Grid size={6}>
                    <TextField fullWidth size="small" label="Title" value={title} onChange={(e) => setTitle(e.target.value)} error={!!errorMessages.title} helperText={errorMessages.title} onFocus={() => handleErrorMessage('title', '')} />
                </Grid>

                <Grid size={6}>
                    <FormControl fullWidth size="small">
                        <InputLabel>Gender</InputLabel>
                        <Select label="Gender" value={gender} onChange={(e) => setGender(e.target.value)} >
                            <MenuItem value="">Select Gender</MenuItem>
                            <MenuItem value="Male">Male</MenuItem>
                            <MenuItem value="Female">Female</MenuItem>
                            <MenuItem value="Unisex">Unisex</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>

                <Grid size={4}>
                    <TextField fullWidth size="small" label="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} error={!!errorMessages.price} helperText={errorMessages.price} onFocus={() => handleErrorMessage('price', '')} />
                </Grid>

                <Grid size={4}>
                    <TextField fullWidth size="small" label="Offer Price" type="number" value={offerPrice} onChange={(e) => setOfferPrice(e.target.value)} />
                </Grid>

                <Grid size={4}>
                    <FormControl fullWidth size="small" error={!!errorMessages.gst}>
                        <InputLabel>GST</InputLabel>
                        <Select label="GST" value={gst} onFocus={() => handleErrorMessage("gst", "")} onChange={(e) => setGst(e.target.value)} >
                            <MenuItem value={0}>0%</MenuItem>
                            <MenuItem value={0.25}>0.25%</MenuItem>
                            <MenuItem value={3}>3%</MenuItem>
                            <MenuItem value={5}>5%</MenuItem>
                            <MenuItem value={18}>18%</MenuItem>
                            <MenuItem value={40}>40%</MenuItem>
                        </Select>
                        {errorMessages.gst && (
                            <div style={{ color: '#d32f2f', fontSize: '0.75rem', marginTop: '3px' }}>
                                {errorMessages.gst}
                            </div>
                        )}
                    </FormControl>

                </Grid>

                <Grid size={12}>
                    <TextField fullWidth size="small" label="Description" multiline rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                </Grid>

                <Grid size={4}>
                    <FileUpload title={"Upload Picture"} file={picture} setfile={setPicture} setErrorMessages={setErrorMessages} />
                    {errorMessages?.picture && (
                        <div style={{ color: '#d32f2f', fontSize: '0.75rem', marginTop: '3px' }}>
                            {errorMessages.picture}
                        </div>
                    )}
                </Grid>

                <Grid size={4} style={{ display: 'flex', justifyContent: 'center' }}>
                    <Button style={{ width: '50%' }} variant="contained" onClick={handleSubmit}>Submit</Button>
                </Grid>
                <Grid size={4} style={{ display: 'flex', justifyContent: 'center' }}>
                    <Button style={{ width: '50%' }} variant="contained" onClick={clearAll}>Reset</Button>
                </Grid>
            </Grid>
        </Paper>
        );
    };

    return (<div style={{ display: 'flex', width: 'auto', height: 'auto', alignSelf: 'center' }}>
        <Paper style={{ display: 'flex', margin: 10, width: 'auto' }}>
            <div style={{ display: 'flex', borderRadius: 10, width: '100%', height: 'auto', margin: 10, justifyContent: 'center', flexDirection: 'column' }}>
                <Grid container spacing={2} style={{ width: '99.8%' }}>
                    <Grid size={12} style={{ width: '100%' }}>
                        <Header title="Product Interface" />
                    </Grid>
                    <Grid size={12} style={{ width: '99%' }}>
                        {productForm()}
                    </Grid>


                    <Grid size={12} style={{ width: '100%' }}>
                        <DisplayAllProduct setRefresh={setRefresh} refresh={refresh} />
                    </Grid>
                </Grid>
            </div>
        </Paper>
    </div>
    );
}