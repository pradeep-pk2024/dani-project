import { useEffect, useState } from "react";
import { getData, postData } from "../services/FetchNodeServices";
import { MaterialReactTable } from "material-react-table";
import Swal from "sweetalert2";
import { IconButton } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Dialog, DialogContent, DialogTitle } from "@mui/material";
import { FormControl, InputLabel, Select, MenuItem, Button, Grid, Paper, TextField } from "@mui/material";

export default function DisplayAllColor({ refresh }) {
    const [colorList, setColorList] = useState([])
    const [dialogOpen, setDialogOpen] = useState(false)
    const [colorId, setColorId] = useState('')
    const [companyId, setCompanyId] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [subcategoryId, setSubcategoryId] = useState('')
    const [colorName, setColorName] = useState('')
    const [errorMessages, setErrorMessages] = useState({})

    const [companyList, setCompanyList] = useState([])
    const [categoryList, setCategoryList] = useState([])
    const [subcategoryList, setSubcategoryList] = useState([])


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
        setDialogOpen(false)
    }
    const handleCompanyChange = (cid) => {
        setCompanyId(cid)
        setCategoryId('')
        setSubcategoryId('')
        setCategoryList([])
        setSubcategoryList([])
        fetchAllCategoryList(cid)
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

        if (colorName.length === 0) {
            handleErrorMessage("colorName", 'Color Name should not be blank...')
            error = true
        }

        if (error) {
            return
        }


        var body = {
            "colorid": colorId,
            'companyid': companyId,
            'categoryid': categoryId,
            'subcategoryid': subcategoryId,
            'color': colorName
        }

        var response = await postData('color/edit_new_color', body)

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            })
            clearAll();
            fetchAllColor();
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
        fetchAllSubcategoryByCategory(cid)
    }


    const colorForm = () => {
        return (
            <div style={{ width: '100%' }}>
                <Paper elevation={2} style={{ width: '100%', height: 'auto', padding: 5 }}>
                    <Grid container spacing={2}>

                        <Grid size={12}>
                            <FormControl fullWidth size="small" error={!!errorMessages.companyId}>
                                <InputLabel>Company</InputLabel>
                                <Select
                                    label="Company"
                                    value={companyId}
                                    onChange={(e) => handleCompanyChange(e.target.value)}
                                    onFocus={() => handleErrorMessage('companyId', '')}
                                >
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
                                <Select
                                    label="Category"
                                    value={categoryId}
                                    onChange={(e) => handleCategoryChange(e.target.value)}
                                    onFocus={() => handleErrorMessage('categoryId', '')}
                                >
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
                                <Select
                                    label="Subcategory"
                                    value={subcategoryId}
                                    onChange={(e) => setSubcategoryId(e.target.value)}
                                    onFocus={() => handleErrorMessage('subcategoryId', '')}
                                >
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


                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} style={{ display: 'flex', justifyContent: 'center' }}>
                            <Button style={{ width: '70%' }} variant="contained" onClick={handleSubmit}>Submit</Button>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} style={{ display: 'flex', justifyContent: 'center' }}>
                            <Button style={{ width: '70%' }} onClick={() => setDialogOpen(false)} variant="contained">Close</Button>
                        </Grid>
                    </Grid>
                </Paper>
            </div>
        )
    }


    const fetchAllColor = async () => {
        var response = await getData('color/display_all_color')        
        setColorList(response.data)
    }

    useEffect(() => {
        fetchAllColor()
    }, [refresh])


    const handleEdit = (row) => {
        fetchAllCategoryList(row.original.companyid)
        fetchAllSubcategoryByCategory(row.original.categoryid)
        setColorId(row.original.colorid)
        setCompanyId(row.original.companyid)
        setCategoryId(row.original.categoryid)
        setSubcategoryId(row.original.subcategoryid)
        setColorName(row.original.color || '')
        setDialogOpen(true)
    }


    const handleDelete = async (row) => {
        const colorId = row.original.colorid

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
                var res = await postData('color/delete_new_color', { colorid: colorId })

                if (res.status) {
                    Swal.fire({
                        title: "Deleted!",
                        text: res.message,
                        icon: "success"
                    });
                    fetchAllColor()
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


    const editForm = () => {
        return (
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth={"md"}>
                <DialogTitle>
                    <div style={{ fontSize: 20 }}>
                        Update Color Details
                        <div style={{ marginTop: 3, width: '42%', height: 3, background: '#FFC312' }}></div>
                    </div>
                </DialogTitle>
                <DialogContent>
                    {colorForm()}
                </DialogContent>
            </Dialog>
        )
    }


    const showColor = () => {
        const columns = [
            {
                accessorKey: 'colorid',
                header: 'ColorId',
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
                accessorKey: 'color',
                header: 'Color',
                size: 80,
            },
        ];

        return (
            <div>
                <MaterialReactTable
                    columns={columns}
                    data={colorList}
                    initialState={{
                        pagination: {
                            pageIndex: 0,
                            pageSize: 3,
                        },
                    }}
                    renderTopToolbarCustomActions={() => (
                        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Archivo', fontSize: 20, fontWeight: 500, margin: 5, color: '#303952' }}>
                            <div>Color List</div>
                            <div style={{ marginTop: 5, width: '100%', height: 2, background: '#FFC312' }}></div>
                        </div>
                    )}
                    enableRowActions
                    positionActionsColumn="last"
                    renderRowActions={({ row, table }) => (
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
            {showColor()}
            {editForm()}
        </div>
    )
}