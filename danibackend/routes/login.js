var express = require('express');
var router = express.Router();
var pool = require("./pool");
var jwt=require('jsonwebtoken')
var env=require('dotenv')
env.config()

router.post('/check_admin_login', function (req, res) {

    pool.query("select * from admin where (emailid=? or mobileno=?) and password=?", [req.body.emailid, req.body.mobileno, req.body.password], function (error, result) {

        if (error) {
            console.log(" ACTUAL ERROR:", error);
            return res.json({ status: false, message: 'Server Error...' });
        }
        else {
            if (result.length == 1) {
                const skey=process.env.secret_key
                const token=jwt.sign({user:result[0]},skey,{expriresIn:'1h'})
                return res.json({status: true,data: result[0] ,message: 'Login Successful',});
            }
            else {
                return res.json({status: false,message: 'Invalid AdminId/Password'});
            }
        }
    });
});

module.exports = router;