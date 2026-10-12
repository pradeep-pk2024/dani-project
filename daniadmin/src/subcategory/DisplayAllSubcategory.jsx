import { useEffect, useState } from "react";
import { getData, serverURL, postData } from "../services/FetchNodeServices";
import { MaterialReactTable } from "material-react-table";
import Swal from "sweetalert2";
import { IconButton } from "@mui/material";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Dialog, DialogContent, DialogTitle } from "@mui/material";
import { FormControl, InputLabel, Select, MenuItem, Button, Grid, Paper, TextField } from "@mui/material";
import FileUpload from "../components/FileUpload";

export default function DisplayAllSubcategory({ refresh, setRefresh }) {
    const [subcategoryList, setSubcategoryList] = useState([]);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [imageDialog, setImageDialog] = useState(false);
    const [subcategoryId, setSubcategoryId] = useState('');
    const [companyId, setCompanyId] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [subcategoryName, setSubcategoryName] = useState('');
    const [icon, setIcon] = useState({ filename: '/logo.PNG', bytes: '' });
    const [errorMessages, setErrorMessages] = useState({});

    const [companyList, setCompanyList] = useState([]);
    const [categoryList, setCategoryList] = useState([]);

    const fetchAllCompanyList = async () => {
        var res = await getData('company/display_all_company');
        setCompanyList(res.data);
    };

    const fetchAllCategoryList = async (cid) => {
        var res = await postData('category/display_all_category_by_companyid', { companyid: cid });
        setCategoryList(res.data);
    };

    useEffect(function () {
        fetchAllCompanyList();


    }, []);

    const fillCompanyList = () => {
        return companyList.map((item) => {
            return <MenuItem key={item.companyid} value={item.companyid}>{item.companyname}</MenuItem>;
        });
    };

    const fillCategoryList = () => {
        return categoryList.map((item) => {
            return <MenuItem key={item.categoryid} value={item.categoryid}>{item.categoryname}</MenuItem>;
        });
    };

    const handleErrorMessage = (label, msg) => {
        setErrorMessages((prev) => ({ ...prev, [label]: msg }));
    };


    const handleSubmit = async () => {
        var error = false;

        if (!companyId || companyId === '') {
            handleErrorMessage("companyId", 'Please select a company...');
            error = true;
        }

        if (!categoryId || categoryId === '') {
            handleErrorMessage("categoryId", 'Please select a category...');
            error = true;
        }

        if (subcategoryName.length === 0) {
            handleErrorMessage("subcategoryName", 'Subcategory Name should not be blank...');
            error = true;
        }

        if (!error) {
            var body = {
                "subcategoryid": subcategoryId,
                'companyid': companyId,
                'categoryid': categoryId,
                'subcategoryname': subcategoryName
            };
            var response = await postData('subcategory/edit_new_subcategory', body);

            if (response.status) {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
                setRefresh(!refresh);
                setDialogOpen(false);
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
        setCategoryId('');
        setSubcategoryName('');
        setIcon({ filename: './logo.PNG', bytes: '' });
        setErrorMessages({});
        setDialogOpen(false);
    };

    const handleCompanyChange = (cid) => {
        setCompanyId(cid)
        fetchAllCategoryList(cid)

    }


    const subcategoryForm = () => {
        return (
            <div style={{ width: '100%' }}>
                <Paper elevation={2} style={{ width: '100%', height: 'auto', padding: 5 }}>
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <FormControl fullWidth size="small" error={!!errorMessages.companyId}>
                                <InputLabel>Company</InputLabel>
                                <Select
                                    label="Company Id"
                                    value={companyId}
                                    onChange={(e) => handleCompanyChange(e.target.value)}
                                    onFocus={() => handleErrorMessage('companyId', '')}>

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
                                    label="Category Id"
                                    value={categoryId}
                                    onChange={(e) => setCategoryId(e.target.value)}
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

                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} style={{ display: 'flex', justifyContent: 'center' }}>
                            <Button style={{ width: '70%' }} variant="contained" onClick={handleSubmit}>Submit</Button>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} style={{ display: 'flex', justifyContent: 'center' }}>
                            <Button style={{ width: '70%' }} onClick={() => setDialogOpen(false)} variant="contained">Close</Button>
                        </Grid>
                    </Grid>
                </Paper>
            </div>
        );
    };

    const fetchAllSubcategory = async () => {
        var response = await getData('subcategory/display_all_subcategory');
        setSubcategoryList(response.data);
    };

    useEffect(function () {
        fetchAllSubcategory();

    }, [refresh]);

    const handleEdit = (row) => {
        fetchAllCategoryList(row.original.companyid)
        setSubcategoryId(row.original.subcategoryid);
        setCompanyId(row.original.companyid);
        setCategoryId(row.original.categoryid);
        setSubcategoryName(row.original.subcategoryname);
        setDialogOpen(true);
    };

    const handleDelete = async (row) => {
        const subcategoryId = row.original.subcategoryid;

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
                var res = await postData('subcategory/delete_new_subcategory', { subcategoryid: subcategoryId });

                if (res.status) {
                    Swal.fire({
                        title: "Deleted!",
                        text: res.message,
                        icon: "success"
                    });
                    setRefresh(!refresh);
                } else {
                    Swal.fire({
                        title: "Error!",
                        text: res.message || "Something went wrong!",
                        icon: "error"
                    });
                }
            }
        });
    };


    const editForm = () => {
        return (
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth={"md"}>
                <DialogTitle>
                    <div style={{ fontSize: 20 }}>
                        Update Subcategory Details
                        <div style={{ marginTop: 3, width: '42%', height: 3, background: '#FFC312' }}></div>
                    </div>
                </DialogTitle>
                <DialogContent>
                    {subcategoryForm()}
                </DialogContent>
            </Dialog>
        );
    };

    const handleEditIcon = async () => {
        var body = new FormData();
        body.append('subcategoryid', subcategoryId);
        body.append('icon', icon.bytes);
        var response = await postData('subcategory/edit_subcategory_icon', body);

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            });
        } else {
            Swal.fire({
                position: "top-end",
                icon: "error",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            });
        }
        setImageDialog(false);
        setRefresh(!refresh);
        await fetchAllSubcategory();
    };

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
        );
    };

    const handleLogoUpdate = (row) => {
        setSubcategoryId(row.original.subcategoryid);
        setIcon({ filename: `${serverURL}images/${row.original.icon}`, bytes: '' });
        setImageDialog(true);
    };

    const showSubcategory = () => {
        const columns = [
            {
                accessorKey: 'subcategoryid',
                header: 'SubcategoryId',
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
                accessorKey: 'subcategoryname',
                header: 'SubcategoryName',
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
        ];

        return (
            <div>
                <MaterialReactTable
                    columns={columns}
                    data={subcategoryList}
                    initialState={{
                        pagination: {
                            pageIndex: 0,
                            pageSize: 3,
                        },
                    }}
                    renderTopToolbarCustomActions={() => (
                        <div style={{ display: 'flex', flexDirection: 'column', fontFamily: 'Archivo', fontSize: 20, fontWeight: 500, margin: 5, color: '#303952' }}>
                            <div>Subcategory List</div>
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
        );
    };

    return (
        <div>
            {showSubcategory()}
            {editForm()}
            {showImage()}
        </div>
    );
}