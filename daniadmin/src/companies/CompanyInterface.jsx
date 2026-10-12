
import { useState } from "react"
import { FormControl, InputLabel, Select, MenuItem, Button, Grid, Paper, TextField } from "@mui/material";
import Header from "../components/Header";
import FileUpload from "../components/FileUpload";
import { postData } from "../services/FetchNodeServices"
import Swal from "sweetalert2"

import { useStyles } from "./CompanyInterfaceCss";
import { Label } from "@mui/icons-material";
import DisplayAllCompany from "./DisplayAllCompany";

export default function CompanyInterface() 
{
    const classes=useStyles()
    const [companyName, setCompanyName] = useState('')
    const [contactPerson, setContactPerson] = useState('')
    const [emailAddress, setEmailAddress] = useState('')
    const [mobileNumber, setMobileNumber] = useState('')
    const [gst, setGst] = useState('')
    const [gstType, setGstType] = useState('Regular Tax Payer')
    const [icon, setIcon] = useState({ filename: '/logo.PNG', bytes: '' })
    const [errorMessages, setErrorMessages] = useState({})
    const [refresh,setRefresh]=useState(false)
    const [loadingState,setLoadingState]=useState(false)
    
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

        if (icon.bytes == '') {
            handleErrorMessages("icon", 'Pls upload company logo...')
            error = true
        }

        if (!error)
            {
                setLoadingState(true)
        
        var body = new FormData()
        body.append('companyname', companyName)
        body.append('contactperson', contactPerson)
        body.append('emailaddress', emailAddress)
        body.append('mobileno', mobileNumber)
        body.append('gst', gst)
        body.append('gsttype', gstType)
        body.append('icon', icon.bytes)
        var response = await postData('company/submit_new_company', body)

        if (response.status) {
            Swal.fire({
                position: "top-end",
                icon: "success",
                title: response.message,
                showConfirmButton: false,
                timer: 1500
            });
            clearAll()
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
        setLoadingState(false)
    }
    }

    const clearAll = () => {
        setCompanyName("")
        setContactPerson("")
        setEmailAddress("")
        setMobileNumber("")
        setGst("")
        setGstType("")
        setIcon({ filename: '/logo.PNG', bytes: '' })
        setErrorMessages({})

    }


    const companyForm = () => {

        return <Paper elevation={3} className={classes.companyFormPaper}>
            <Grid container spacing={2}>
                <Grid size={4}>
                    <TextField onFocus={() => handleErrorMessages('companyName', '')} error={errorMessages.companyName} helperText={errorMessages.companyName} value={companyName} onChange={(e) => setCompanyName(e.target.value)} fullWidth size="small" label="Company Name" />
                </Grid>
                <Grid size={4}>
                    <TextField onFocus={() => handleErrorMessages('contactPerson', '')} error={errorMessages.contactPerson} helperText={errorMessages.contactPerson} value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} fullWidth size="small" label="Contact Person" />
                </Grid>
                <Grid size={4}>
                    <TextField error={errorMessages.emailAddress} helperText={errorMessages.emailAddress} onFocus={() => handleErrorMessages('emailAddress', '')} value={emailAddress} onChange={(e) => setEmailAddress(e.target.value)} fullWidth size="small" label="Email Address" />
                </Grid>
                <Grid size={4}>
                    <TextField error={errorMessages.mobileNumber} helperText={errorMessages.mobileNumber} onFocus={() => handleErrorMessages('mobileNumber', '')} value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} fullWidth size="small" label="Mobile Number" />
                </Grid>
                <Grid size={4}>
                    <TextField error={errorMessages.gst} helperText={errorMessages.gst} onFocus={() => handleErrorMessages('gst', '')} value={gst} onChange={(e) => setGst(e.target.value)} fullWidth size="small" label="GST Number" />
                </Grid>
                <Grid size={4}>
                    <FormControl fullWidth size="small">
                        <InputLabel>Gst Type</InputLabel>

                        <Select
                            label="Gst Type"
                            value={gstType}
                            onChange={(e) => setGstType(e.target.value)}>

                            <MenuItem value="Regular Tax Payer">Regular Tax Payer</MenuItem>
                            <MenuItem value="Composition Scheme">Composition Scheme</MenuItem>

                        </Select>
                    </FormControl>
                </Grid>

                <Grid size={4} className={classes.flexDisplay}>
                    <FileUpload setErrorMessages={setErrorMessages} title={"Upload File"} file={icon} setfile={setIcon} />
                    <div className={classes.upload}>{errorMessages?.icon}</div>
                </Grid>

                <Grid size={4} className={classes.flexDisplayCenter}>
                    <Button className="button-width" variant="contained" onClick={handleSubmit} style={{width:'40%'}} loading={loadingState} loadingPosition="start"> Submit</Button>
                </Grid>
                <Grid size={4} className={classes.flexDisplayCenter}>
                    <Button  className="button-width" onClick={clearAll} variant="contained" style={{width:'40%'}}> Reset</Button>
                </Grid>
            </Grid>

        </Paper>
    }


    return (<div className={classes.aroot}>
    <Paper className={classes.root }>
        <div className={classes.box}>
            <Grid container spacing={2} className={classes.companyinterfacegrid}>
                <Grid size={12} className={classes.fullwidth}>
                    <Header title="Company Interface" />
                </Grid>

                <Grid size={12} className={classes.fullwidth}>
                    {companyForm()}
                </Grid>

                <Grid size={12} style={{width:'100%'}}>
                    <DisplayAllCompany setRefresh={setRefresh} refresh={refresh} />
                </Grid>

            </Grid>
        </div>
    </Paper>
    </div>)

}