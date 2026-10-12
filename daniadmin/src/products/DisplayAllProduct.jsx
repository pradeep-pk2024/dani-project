import { useEffect, useState } from "react";
import { getData, postData, serverURL } from "../services/FetchNodeServices";
import { MaterialReactTable } from "material-react-table";
import Swal from "sweetalert2";
import { IconButton, Dialog, DialogContent, DialogTitle, FormControl, InputLabel, Select, MenuItem, Button, Grid, Paper, TextField } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import FileUpload from "../components/FileUpload";

export default function DisplayAllProduct({ refresh }) {
    const [productList, setProductList] = useState([])
    const [dialogOpen, setDialogOpen] = useState(false)
    const [imageDialog, setImageDialog] = useState(false)
    const [productId, setProductId] = useState('')
    const [companyId, setCompanyId] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [subcategoryId, setSubcategoryId] = useState('')
    const [colorId, setColorId] = useState('')
    const [size, setSize] = useState('')
    const [dimension, setDimension] = useState('')
    const [title, setTitle] = useState('')
    const [gender, setGender] = useState('')
    const [price, setPrice] = useState('')
    const [offerPrice, setOfferPrice] = useState('')
    const [description, setDescription] = useState('')
    const [rating, setRating] = useState('')
    const [picture, setPicture] = useState({ filename: '/logo.PNG', bytes: '' })
    const [errorMessages, setErrorMessages] = useState({})
    const [companyList, setCompanyList] = useState([])
    const [categoryList, setCategoryList] = useState([])
    const [subcategoryList, setSubcategoryList] = useState([])
    const [colorList, setColorList] = useState([])

    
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
        setRating('')
        setPicture({ filename: '/logo.PNG', bytes: '' })
        setErrorMessages({})
        setDialogOpen(false)
    }

    
    const fetchAllProduct = async () => {
        var response = await getData('product/display_all_product')
        setProductList(response.data)
    }

    useEffect(() => {
        fetchAllProduct()
    }, [refresh])


    const handleEdit = (row) => {
        fetchAllCategoryList(row.original.companyid)
        fetchAllSubcategoryByCategory(row.original.categoryid)
        fetchAllColorBySubcategory(row.original.subcategoryid)
        setProductId(row.original.productid)
        setCompanyId(row.original.companyid)
        setCategoryId(row.original.categoryid)
        setSubcategoryId(row.original.subcategoryid)
        setColorId(row.original.colorid)
        setSize(row.original.size)
        setDimension(row.original.dimension)
        setTitle(row.original.title)
        setGender(row.original.gender)
        setPrice(row.original.price)
        setOfferPrice(row.original.offerprice)
        setDescription(row.original.description)
        setRating(row.original.rating)
        setDialogOpen(true)
    }

    const handleDelete = async (row) => {
        const productId = row.original.productid

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                var res = await postData('product/delete_product', { productid: productId })

                if (res.status) {
                    Swal.fire({
                        title: "Deleted!",
                        text: res.message,
                        icon: "success"
                    });
                    fetchAllProduct();
                } else {
                    Swal.fire({
                        title: "Error!",
                        text: res.message || "Something went wrong!",
                        icon: "error"
                    })
                }
            }
        })
    }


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
        if (!colorId || colorId === '') {
            handleErrorMessage("colorId", 'Please select a color...')
            error = true
        }
        if (title.length === 0) {
            handleErrorMessage("title", 'Title should not be blank...')
            error = true
        }
        if (price.length === 0) {
            handleErrorMessage("price", 'Price should not be blank...')
            error = true
        }

        if (error) return

        var body = {
            "productid": productId, "companyid": companyId, "categoryid": categoryId, 
            "subcategoryid": subcategoryId, "colorid": colorId, "size": size,
            "dimension": dimension, "title": title, "gender": gender, "price": price,
            "offerprice": offerPrice, "description": description, "rating": rating
        }
        var response = await postData('product/edit_product', body);

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            })
            clearAll()
            fetchAllProduct()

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

    const handleEditPicture = async () => {
        var body = new FormData()
        body.append('productid', productId)
        body.append('picture', picture.bytes)

        var response = await postData('product/edit_product_picture', body)

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            })
            setImageDialog(false)
            fetchAllProduct()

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

    const editForm = () => {
        return (
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth={"md"} fullWidth>
                <DialogTitle>
                    <div style={{ fontSize: 20 }}>
                        Update Product Details
                        <div style={{ marginTop: 3, width: '42%', height: 3, background: '#FFC312' }}></div>
                    </div>
                </DialogTitle>
                <DialogContent>
                    <Paper elevation={2} style={{ width: '100%', height: 'auto', padding: 10 }}>
                        <Grid container spacing={2}>
                            <Grid size={6}>
                                <FormControl fullWidth size="small" error={!!errorMessages.companyId}>
                                    <InputLabel>Company</InputLabel>
                                    <Select label="Company" value={companyId} onChange={(e) => handleCompanyChange(e.target.value)} onFocus={() => handleErrorMessage('companyId', '')} >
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

                            
                            <Grid size={6}>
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

                            <Grid size={6}>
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

                            
                            <Grid size={6}>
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

                            <Grid size={12}>
                                <TextField fullWidth size="small" label="Title" value={title} onChange={(e) => setTitle(e.target.value)} error={!!errorMessages.title} helperText={errorMessages.title} onFocus={() => handleErrorMessage('title', '')} />
                            </Grid>

                            <Grid size={4}>
                                <FormControl fullWidth size="small">
                                    <InputLabel>Gender</InputLabel>
                                    <Select label="Gender" value={gender} onChange={(e) => setGender(e.target.value)} >
                                        <MenuItem value="">Select Gender</MenuItem>
                                        <MenuItem value="Male">Male</MenuItem>
                                        <MenuItem value="Female">Female</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid>

                            <Grid size={4}>
                                <TextField fullWidth size="small" label="Size" value={size} onChange={(e) => setSize(e.target.value)} />
                            </Grid>

                            <Grid size={4}>
                                <TextField fullWidth size="small" label="Dimension" value={dimension} onChange={(e) => setDimension(e.target.value)} />
                            </Grid>

                            <Grid size={4}>
                                <TextField fullWidth size="small" label="Price" type="number" value={price} onChange={(e) => setPrice(e.target.value)} error={!!errorMessages.price} helperText={errorMessages.price} onFocus={() => handleErrorMessage('price', '')} />
                            </Grid>

                            <Grid size={4}>
                                <TextField fullWidth size="small" label="Offer Price" type="number" value={offerPrice} onChange={(e) => setOfferPrice(e.target.value)} />
                            </Grid>

                            
                            <Grid size={4}>
                                <TextField fullWidth size="small" label="Rating" type="number" value={rating} onChange={(e) => setRating(e.target.value)} />
                            </Grid>

                            <Grid size={12}>
                                <TextField fullWidth size="small" label="Description" multiline rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                            </Grid>

                            <Grid size={6} style={{ display: 'flex', justifyContent: 'center' }}>
                                <Button style={{ width: '70%' }} variant="contained" onClick={handleSubmit}>Update</Button>
                            </Grid>
                            <Grid size={6} style={{ display: 'flex', justifyContent: 'center' }}>
                                <Button style={{ width: '70%' }} variant="contained" onClick={() => setDialogOpen(false)}>Close</Button>
                            </Grid>
                        </Grid>
                    </Paper>
                </DialogContent>
            </Dialog>
        )
    }


    const handlePictureUpdate = (row) => {
        setProductId(row.original.productid)
        setPicture({ filename: `${serverURL}images/${row.original.picture}`, bytes: '' })
        setImageDialog(true)
    }

    const showImageDialog = () => {
        return (
            <Dialog open={imageDialog} onClose={() => setImageDialog(false)} maxWidth={"md"}>
                <DialogContent>
                    <Grid container spacing={2} style={{ width: 300 }}>
                        <Grid size={12}>
                            <img src={picture.filename} style={{ width: '100%' }} alt="Product" />
                        </Grid>
                        <Grid size={12}>
                            <FileUpload title={"Upload Picture"} file={picture} setfile={setPicture} setErrorMessages={setErrorMessages} />
                        </Grid>
                        <Grid size={6}>
                            <Button variant="contained" fullWidth onClick={handleEditPicture}>Update</Button>
                        </Grid>
                        <Grid size={6}>
                            <Button variant="contained" fullWidth onClick={() => setImageDialog(false)}>Cancel</Button>
                        </Grid>
                    </Grid>
                </DialogContent>
            </Dialog>
        )
    }

    const showProduct = () => {
        const columns = [
            {
                accessorKey: 'productid',
                header: 'ProductId',
                size: 20,
            },
            {
                header: 'Company',
                Cell: ({ row }) => (<div>{row.original.companyid}/{row.original.companyname}</div>),
                size: 50
            },
            {
                header: 'Category',
                Cell: ({ row }) => (<div>{row.original.categoryid}/{row.original.categoryname}</div>),
                size: 50
            },
            {
                header: 'Subcategory',
                Cell: ({ row }) => (<div>{row.original.subcategoryid}/{row.original.subcategoryname}</div>),
                size: 50
            },
            {
                header: 'Color',
                Cell: ({ row }) => (<div>{row.original.colorid}/{row.original.color}</div>),
                size: 50
            },
            {
                accessorKey: 'title',
                header: 'Title',
                size: 80,
            },
            {
                accessorKey: 'price',
                header: 'Price',
                size: 40,
            },
            {
                accessorKey: 'gender',
                header: 'Gender',
                size: 30,
            },
            {
                header: 'Picture',
                Cell: ({ row }) => (
                    <div style={{ cursor: 'pointer' }} onClick={() => handlePictureUpdate(row)}>
                        <img src={`${serverURL}images/${row.original.picture}?v=${Date.now()}`} style={{ width: 35, height: 35, objectFit: 'cover', borderRadius: 5 }} alt="product" />
                    </div>
                )
            },
        ];

        return (<div><MaterialReactTable
                    columns={columns} data={productList}
                    initialState={{
                        pagination: {
                            pageIndex: 0,
                            pageSize: 2,
                        },
                    }}
                    renderTopToolbarCustomActions={() => (
                        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Archivo', fontSize: 20, fontWeight: 500, margin: 5, color: '#303952' }}>
                            <div>Product List</div>
                            <div style={{ marginTop: 5, width: '100%', height: 2, background: '#FFC312' }}></div>
                        </div>
                    )}
                    enableRowActions
                    positionActionsColumn="last"
                    renderRowActions={({ row }) => (
                        <div style={{ display: 'flex' }}>
                            <IconButton onClick={() => handleEdit(row)}>
                                <EditIcon />
                            </IconButton>
                            <IconButton onClick={() => handleDelete(row)}>
                                <DeleteIcon />
                            </IconButton>
                        </div>
                    )}
                />
            </div>
        )
    }

    return (
        <div>
            {showProduct()}
            {editForm()}
            {showImageDialog()}
        </div>
    )
}