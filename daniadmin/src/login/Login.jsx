import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStyles } from "./LoginCss";
import { postData } from "../services/FetchNodeServices";
import Swal from "sweetalert2";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';

import { Grid, TextField, Checkbox, Button, Link, IconButton, InputAdornment } from "@mui/material";

export default function Login() {
    const classes = useStyles();
    const navigate = useNavigate();

    const [emailid, setEmailid] = useState('');
    const [password, setPassword] = useState('');
    const [remember, setRemember] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        if (emailid.trim() === '' || password.trim() === '') {
            setMessage('Please enter email and password');
            return;
        }

        var response = await postData('login/check_admin_login', { emailid, password });

        if (response.status) {
            Swal.fire({ icon: 'success', title: response.message || 'Login Successful' });
            localStorage.setItem('ADMIN', JSON.stringify(response.data));
            navigate('/dashboard');
        } else {
            setMessage(response.message || 'Invalid Email or Password');
        }
    };

    return (
        <div className={classes.mainbox}>
            <div className={classes.container}>
                <div className={classes.loginBox}>

                    <img src="/tallybuddy.png" className={classes.loginImage} alt="Logo" />

                    <h1 className={classes.welcomeTitle}> Welcome to Login </h1>

                    <form onSubmit={handleLogin}>
                        <Grid container spacing={2}>

                            <Grid size={12} className={classes.inputGroup}>
                                <TextField fullWidth label="Email or mobileNo" type="text" className={classes.inputField} value={emailid} onChange={(e) => { setEmailid(e.target.value); setMessage(''); }} required />
                            </Grid>

                            <Grid size={12} className={classes.inputGroup}>
                                <TextField fullWidth label="Password" type={showPassword ? "text" : "password"} className={classes.inputField} value={password} onChange={(e) => { setPassword(e.target.value); setMessage(''); }} required
                                    slotProps={{
                                        input: {
                                            endAdornment: (<InputAdornment position="end">
                                                <IconButton onClick={() => setShowPassword(!showPassword)} className={classes.eyeIcon} >
                                                    {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                                </IconButton>
                                            </InputAdornment>
                                            )
                                        }
                                    }}
                                />
                            </Grid>

                            <Grid size={12} className={classes.optionsRow}>
                                <label className={classes.rememberMe}>
                                    <Checkbox className={classes.checkbox} checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                                    Remember me
                                </label>
                                <Link href="#" className={classes.forgotLink}>Forgot password?</Link>
                            </Grid>

                            {message && (
                                <Grid size={12}>
                                    <p className={classes.errorText}>{message}</p>
                                </Grid>
                            )}

                            <Grid size={12}>
                                <Button type="submit" variant="contained" className={classes.loginBtn} fullWidth >
                                    Log In
                                </Button>
                            </Grid>


                            <Grid size={12} className={classes.bottomText}>
                                New on our platform? <Link href="#" className={classes.bottomLink}>Create an account</Link>
                            </Grid>

                        </Grid>
                    </form>
                </div>
            </div>
        </div>
    );
}