import { useEffect, useState } from "react"
import { getData, serverURL, postData } from "../services/FetchNodeServices"
import { MaterialReactTable } from "material-react-table"  
import Swal from "sweetalert2"
import { IconButton } from "@mui/material"
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Dialog, DialogContent, DialogTitle } from "@mui/material"
import { FormControl, InputLabel, Select, MenuItem, Button, Grid, Paper, TextField } from "@mui/material";
import FileUpload from "../components/FileUpload"
import { useStyles } from "./CategoeryInterfaceCss"

export default function DisplayAllCategory({ refresh, setRefresh }) {
    const classes = useStyles()
    
    const [categoryList, setCategoryList] = useState([])
    const [dialogOpen, setDialogOpen] = useState(false)
    const [imageDialog, setImageDialog] = useState(false)
    const [categoryId, setCategoryId] = useState('')
    const [companyId, setCompanyId] = useState('')
    const [categoryName, setCategoryName] = useState('')
    const [icon, setIcon] = useState({ filename: '/logo.PNG', bytes: '' })
    const [errorMessages, setErrorMessages] = useState({})

    /********************Edit form***********************/

    const [companyList, setCompanyList] = useState([])

    const fetchAllcompanyList = async () => {
        var res = await getData('company/display_all_company')
        setCompanyList(res.data)
    }

    useEffect(function () {
        fetchAllcompanyList()
    }, [])

    const fillCompanyList = () => {
        return companyList.map((item) => {
            return <MenuItem key={item.companyid} value={item.companyid}>{item.companyname}</MenuItem>
        })
    }

    const handleErrorMessage = (label, msg) => {
        setErrorMessages((prev) => ({ ...prev, [label]: msg }))
    }

    const handleSubmit = async () => {
        var error = false

        if (!companyId || companyId === '') {
            handleErrorMessage("companyId", 'Please select a company...')
            error = true
        }

        if (categoryName.length === 0) {
            handleErrorMessage("categoryName", 'Category Name should not be blank...')
            error = true
        }

        if (!error) {
            var body = {
                "categoryid": categoryId,
                'companyid': companyId,
                'categoryname': categoryName
            }
            var response = await postData('category/edit_new_category', body)

            if (response.status) {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                })
                setRefresh(!refresh)
                setDialogOpen(false)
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
    }

    const clearAll = () => {
        setCompanyId("")
        setCategoryName("")
        setIcon({ filename: './logo.PNG', bytes: '' })
        setErrorMessages({})
        setDialogOpen(false)
    }

    const categoryForm = () => {
        return (
            <div style={{ width: '100%' }}>
                <Paper elevation={2} style={{ width: '100%', height: 'auto', padding: 5 }}>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <FormControl fullWidth size="small" error={!!errorMessages.companyId}>
                                <InputLabel>Company</InputLabel>
                                <Select
                                    value={companyId}
                                    label="Company"
                                    onFocus={() => handleErrorMessage('companyId', '')}
                                    onChange={(e) => setCompanyId(e.target.value)}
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

    /*******************************************/

    const fetchAllCategory = async () => {
        var response = await getData('category/display_all_category')
        setCategoryList(response.data)
    }

    useEffect(function () {
        fetchAllCategory()
    }, [refresh])

    const handleEdit = (row) => {
        setCategoryId(row.original.categoryid)
        setCompanyId(row.original.companyid)
        setCategoryName(row.original.categoryname)
        setErrorMessages({})
        setDialogOpen(true)
    }

    const handleDelete = async (row) => {
        const categoryId = row.original.categoryid

        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async (result) => {
            if (result.isConfirmed) {
                var res = await postData('category/delete_new_category', { categoryid: categoryId })

                if (res.status) {
                    Swal.fire({
                        title: "Deleted!",
                        text: res.message,
                        icon: "success"
                    })
                    setRefresh(!refresh)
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
                        Update Category Details
                        <div style={{ marginTop: 3, width: '42%', height: 3, background: '#FFC312' }}></div>
                    </div>
                </DialogTitle>
                <DialogContent>
                    {categoryForm()}
                </DialogContent>
            </Dialog>
        )
    }

    const handleEditIcon = async () => {
        var body = new FormData()
        body.append('categoryid', categoryId)
        body.append('icon', icon.bytes)
        var response = await postData('category/edit_category_icon', body)

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            })
        } else {
            Swal.fire({
                position: "top-end",
                icon: "error",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            })
        }
        setImageDialog(false)
        setRefresh(!refresh)
        await fetchAllCategory()
    }

    const showImage = () => {
        return (
            <Dialog open={imageDialog} onClose={() => setImageDialog(false)} maxWidth={"md"}>
                <DialogContent>
                    <Grid container spacing={2} style={{ width: 300 }}>
                        <Grid size={12}>
                            <img src={icon.filename} style={{ width: '100%' }} alt="Icon" />
                        </Grid>
                        <Grid size={12}>
                            <FileUpload title={"Upload File"} file={icon} setfile={setIcon} setErrorMessages={setErrorMessages} />
                        </Grid>
                        <Grid size={6}>
                            <Button variant="contained" fullWidth onClick={handleEditIcon}>Edit</Button>
                        </Grid>
                        <Grid size={6}>
                            <Button variant="contained" fullWidth onClick={() => setImageDialog(false)}>Cancel</Button>
                        </Grid>
                    </Grid>
                </DialogContent>
            </Dialog>
        )
    }

    const handleLogoUpdate = (row) => {
        setCategoryId(row.original.categoryid)
        setIcon({ filename: `${serverURL}images/${row.original.icon}`, bytes: '' })
        setImageDialog(true)
    }


    const showCategory = () => {
        const columns = [
            {
                accessorKey: 'categoryid',
                header: 'CategoryId',
                size: 20,
            },
            {
                header: 'Company',
                Cell: ({ row }) => (<div>{row.original.companyid}/{row.original.companyname}</div>),
                size: 50
            },
            {
                accessorKey: 'categoryname',
                header: 'CategoryName',
                size: 50,
            },
            {
                header: 'Logo',
                Cell: ({ row }) => (
                    <div style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }} onClick={() => handleLogoUpdate(row)}>
                        <img src={`${serverURL}images/${row.original.icon}?v=${Date.now()}`} style={{ width: 35 }} alt="icon" />
                    </div>
                )
            },
        ]

        return (
            <div>
                <MaterialReactTable
                    columns={columns}
                    data={categoryList}
                    initialState={{
                        pagination: {
                            pageIndex: 0,
                            pageSize: 3,
                        },
                    }}
                    renderTopToolbarCustomActions={() => (
                        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Archivo', fontSize: 20, fontWeight: 500, margin: 5, color: '#303952' }}>
                            <div>Category List</div>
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
            {showCategory()}
            {editForm()}
            {showImage()}
        </div>
    )
}