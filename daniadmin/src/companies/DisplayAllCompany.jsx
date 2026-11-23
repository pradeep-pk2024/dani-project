import { useEffect, useState } from "react"
import { getData, serverURL, postData } from "../services/FetchNodeServices"
import { MaterialReactTable, useMaterialReactTable } from "material-react-table"
import { data } from "react-router-dom"
import Swal from "sweetalert2"
import Header from "../components/Header"
import { Refresh } from "@mui/icons-material"
import { IconButton } from "@mui/material"
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { Dialog, DialogContent, DialogTitle } from "@mui/material"
import { FormControl, InputLabel, Select, MenuItem, Button, Grid, Paper, TextField } from "@mui/material";
import FileUpload from "../components/FileUpload"

import { useStyles } from "./CompanyInterfaceCss";

export default function DisplayAllCompany({ refresh, setRefresh }) {
    const classes = useStyles()
    const [companyList, setCompanyList] = useState([])
    const [dialogOpen, setDialogOpen] = useState(false)
    const [imageDialog, setImageDialog] = useState(false)
    const [companyName, setCompanyName] = useState('')
    const [contactPerson, setContactPerson] = useState('')
    const [emailAddress, setEmailAddress] = useState('')
    const [mobileNumber, setMobileNumber] = useState('')
    const [gst, setGst] = useState('')
    const [companyId, setCompanyId] = useState('')
    const [gstType, setGstType] = useState('Regular Tax Payer')
    const [icon, setIcon] = useState({ filename: '/logo.PNG', bytes: '' })
    const [errorMessages, setErrorMessages] = useState({})


    const handleErrorMessages = (label, mgs) => {

        setErrorMessages((prev) => ({ ...prev, [label]: mgs }))

    }
    const handleSubmit = async () => {
        var error = false
        if (companyName.length == 0) {
            handleErrorMessages("companyName", 'company Name should not be blank...')
            error = true
        }

        if (contactPerson.length == 0) {
            handleErrorMessages("contactPerson", 'contact person should not be blank...')
            error = true
        }
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailAddress.length != 0 && !regex.test(emailAddress)) {
            handleErrorMessages("emailAddress", 'pls check email address...')
            error = true
        }

        if (mobileNumber.length == 0) {
            handleErrorMessages("mobileNumber", 'mobile number should not be blank...')
            error = true
        }

        const regexmobile = /^[0-9]{10}$/;
        if (!regexmobile.test(mobileNumber)) {
            handleErrorMessages("mobileNumber", 'pls check mobile number...')
            error = true
        }

        if (gst.length == 0) {
            handleErrorMessages("gst", 'GST number should not be blank...')
            error = true
        }

        const regexgst = /^[0-9A-Za-z]{15}$/;
        if (!regexgst.test(gst)) {
            handleErrorMessages("gst", 'Invalid GST number...')
            error = true
        }

        if (!error) {

            var body = {
                'companyid': companyId, 'companyname': companyName, 'contactperson': contactPerson, 'emailaddress': emailAddress,
                'mobileno': mobileNumber, 'gst': gst, 'gsttype': gstType
            }
            var response = await postData('company/edit_new_company', body)

            if (response.status) {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
                setRefresh(!refresh)
            }
            else {
                Swal.fire({
                    position: "top-end",
                    icon: "error",
                    title: response.message,
                    showConfirmButton: false,
                    timer: 1500
                });
            }
            setRefresh(!refresh)
        }
        else {
            alert("Error in validation")
        }
    }

    const clearAll = () => {
        setCompanyName("")
        setContactPerson("")
        setEmailAddress("")
        setMobileNumber("")
        setGst("")
        setGstType("")
        setIcon({ filename: '/dani-logo.png', bytes: '' })
        setErrorMessages({})

    }


    const companyForm = () => {

        return (
            <div style={{ width: '100%' }}>

                <Paper elevation={3} className={classes.companyFormPaper}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
                            <TextField onFocus={() => handleErrorMessages('companyName', '')} error={errorMessages.companyName} helperText={errorMessages.companyName} value={companyName} onChange={(e) => setCompanyName(e.target.value)} fullWidth size="small" label="Company Name" />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
                            <TextField onFocus={() => handleErrorMessages('contactPerson', '')} error={errorMessages.contactPerson} helperText={errorMessages.contactPerson} value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} fullWidth size="small" label="Contact Person" />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
                            <TextField error={errorMessages.emailAddress} helperText={errorMessages.emailAddress} onFocus={() => handleErrorMessages('emailAddress', '')} value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} fullWidth size="small" label="Email Address" />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
                            <TextField error={errorMessages.mobileNumber} helperText={errorMessages.mobileNumber} onFocus={() => handleErrorMessages('mobileNumber', '')} value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} fullWidth size="small" label="Mobile Number" />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
                            <TextField error={errorMessages.gst} helperText={errorMessages.gst} onFocus={() => handleErrorMessages('gst', '')} value={gst} onChange={(e) => setGst(e.target.value)} fullWidth size="small" label="GST Number" />
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 4 }}>
                            <FormControl fullWidth size="small">
                                <InputLabel>Gst Type</InputLabel>

                                <Select
                                    label="Gst Type"
                                    value={gstType}
                                    onChange={(e) => setGstType(e.target.value)}
                                >

                                    <MenuItem value="Regular Tax Payer">Regular Tax Payer</MenuItem>
                                    <MenuItem value="Composition Scheme">Composition Scheme</MenuItem>

                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} className={classes.flexDisplayCenter}>
                            <Button className="button-width" variant="contained" onClick={handleSubmit}> Submit</Button>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 6, md: 6, lg: 6 }} className={classes.flexDisplayCenter}>
                            <Button className="button-width" onClick={() => setDialogOpen(false)} variant="contained"> Close</Button>
                        </Grid>
                    </Grid>

                </Paper>
            </div>
        )
    }






    //=============================================


    const fetchAllCompany = async () => {

        var response = await getData('company/display_all_company')
        setCompanyList(response.data)

    }
    useEffect(function () {
        fetchAllCompany()
    }, [refresh])

    const handleEdit = (row) => {
        setCompanyId(row.original.companyid)
        setCompanyName(row.original.companyname)
        setContactPerson(row.original.contactperson)
        setEmailAddress(row.original.emailaddress)
        setMobileNumber(row.original.mobileno)
        setGst(row.original.gst)
        setGstType(row.original.gsttype)
        setDialogOpen(true)
    }
    const handleDelete = async (row) => {
        const companyId = row.original.companyid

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
                var res = await postData('company/delete_new_company', { companyid: companyId })

                if (res.status) {
                    Swal.fire({
                        title: "Deleted!",
                        text: res.message,
                        icon: "success"
                    });
                    setRefresh(!refresh)

                } else {
                    Swal.fire({
                        title: "Error!",
                        text: res.message || "Something went wrong!",
                        icon: "error"
                    });
                }
            }
        })

        setRefresh(!refresh)
    }
    const editForm = () => {
        return (<div>
            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth={"md"} >
                <DialogTitle>
                    <div style={{ fontSize: 20 }}>
                        Update Company Details
                        <div  className={classes.details}></div>
                    </div>
                </DialogTitle>
                <DialogContent>
                    {companyForm()}
                </DialogContent>

            </Dialog>
        </div>)
    }
    const handleEditIcon = async() => {
        var body = new FormData()
        body.append('companyid', companyId)
        body.append('icon', icon.bytes)
        var response = await postData('company/edit_company_icon', body)

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            });
        }
        else {
            Swal.fire({
                position: "top-end",
                icon: "error",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            });
        }
        setImageDialog(false)
        setRefresh(!refresh)

    }

const showImage = () => {
    return <div><Dialog open={imageDialog} onClose={()=>setImageDialog(false)} maxWidth="md">
        <DialogContent>

            <Grid container spacing={2} style={{ width: 300 }}>
                <Grid size={12}>

                    <img src={icon.filename} style={{ width: '100%' }} />
                </Grid>
                <Grid size={12}>
                    <FileUpload title={"Upload File"} file={icon} setfile={setIcon} setErrorMessages={setErrorMessages} />
                </Grid>
                <Grid size={6}>
                    <Button variant="contained" fullWidth onClick={handleEditIcon}>Edit</Button>
                </Grid>
                <Grid>
                    <Button variant="contained" fullWidth onClick={()=>setImageDialog(false)}>Cancel</Button>
                </Grid>
            </Grid>
        </DialogContent>
    </Dialog></div>
}

const handleLogoUpdate = (row) => {
    setCompanyId(row.original.companyid)
    setIcon({ filename: `${serverURL}images/${row.original.icon}`, bytes: '' })
    setImageDialog(true)
}

const showCompany = () => {
    const columns = [{
        header: 'Company',
        Cell: ({ row }) => (<div>{row.original.companyid}/{row.original.companyname}</div>),
        size: 50,
    },
    {
        header: 'Contact Details',
        Cell: ({ row }) => (<div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 'bold' }}>{row.original.contactperson}</div>
            <div>+91{row.original.mobileno}</div>
        </div>),
        size: 50,
    },
    { accessorKey: "emailaddress", header: "Email" },
    {
        header: "GST",
        Cell: ({ row }) => (<div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontWeight: 'bold', color: 'red' }}>{row.original.gst}</div>
            <div>{row.original.gsttype}</div>
        </div>)
    },

    {
        header: "Logo",
        Cell: ({ row }) => (<div style={{ display: 'flex', flexDirection: 'column', cursor: 'pointer' }} onClick={() => handleLogoUpdate(row)}>
            <div><img src={`${serverURL}images/${row.original.icon}`} style={{ width: 40, borderRadius: 5 }} /></div>
        </div>)
    },


    ]
    return (<div><MaterialReactTable

        columns={columns} data={companyList}

        initialState={{
            pagination: {
                pageSize: 3, pageIndex: 0
            }
        }}

        renderTopToolbarCustomActions={() =>

            <div className={classes.list}>
                <div>companies List</div>
                <div  className={classes.color}></div>
            </div>
        }

        enableRowActions
        positionActionsColumn="last"

        renderRowActions={({ row, table }) => (
            <div style={{ display: 'flex' }}>

                <IconButton onClick={() => handleEdit(row)}><EditIcon /></IconButton>
                <IconButton onClick={() => handleDelete(row)}><DeleteIcon /></IconButton>


            </div>



        )}

    /></div>)

}

return (<div>
    {showCompany()}
    {editForm()}
    {showImage()}
</div>)
}