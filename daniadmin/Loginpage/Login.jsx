import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStyles } from "./LoginCss2";
import { postData } from "../services/FetchNodeServices";
import Swal from "sweetalert2";

export default function Login() {
    const classes = useStyles();
    const navigate = useNavigate();

    const [emailid, setEmailid] = useState('');
    const [password, setPassword] = useState('');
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
        <div className={classes.main}>
            <div className={classes.container}>
                <div className={classes.box}>
                    <img src="/logo.PNG" className={classes.image} alt="jewellery" />

                    <div className={classes.flavor}>
                        <h2>Welcome To <br />Dani Vani Vici</h2>
                        <p>"Where Every Price Tells a Story"<br />" Shine Bright With Dani Vani Vici"</p>
                    </div>

                    <div className={classes.login}>
                        <h3 className={classes.h3}>Dani-Vani-Vici</h3>
                        <div className={classes.rightBox}>
                            <form onSubmit={handleLogin}>
                                <label></label>
                                <div className={classes.inputBox}>
                                    <input
                                        required
                                        type="email"
                                        placeholder="Enter Email"
                                        value={emailid}
                                        onChange={(e) => { setEmailid(e.target.value); setMessage(''); }}
                                        className={classes.rightBoxInput}
                                    />
                                    <i className={`fas fa-envelope ${classes.inputBoxIcon}`}></i>
                                </div>

                                <label></label>
                                <div className={classes.inputBox}>
                                    <input
                                        required
                                        type="password"
                                        placeholder="Enter Password"
                                        value={password}
                                        onChange={(e) => { setPassword(e.target.value); setMessage(''); }}
                                        className={classes.rightBoxInput}
                                    />
                                    <i className={`fas fa-lock ${classes.inputBoxIcon}`}></i>
                                </div>

                                <div className={classes.extraLinks}>
                                    <a href="#" className={classes.extraLinksA}>Forgot Password</a>
                                    <a href="#" className={classes.extraLinksA}>Register</a>
                                </div>

                                <button type="submit" className={classes.rightBoxButton}>Log in</button>

                                <div className={classes.textCenter}>
                                    <span className={classes.textCenterSpan}>Are you new? </span>
                                    <a href="#" className={classes.createAccount}>Create an Account</a>
                                </div>

                                <div className={classes.message}>
                                    <span>{message}</span>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <div className={classes.imagediv}></div>
        </div>
    );
}