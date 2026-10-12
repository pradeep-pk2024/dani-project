var express = require('express');
var router = express.Router();
var pool = require("./pool")
var upload = require("./multer")


router.post('/submit_new_category', upload.single("icon"), function (req, res, next) {
    try {

        console.log(req.body)
        console.log(req.file)
        pool.query("insert into category (companyid, categoryname, icon) value(?,?,?)", [req.body.companyid, req.body.categoryname, req.file.filename], function (error, result) {

            if (error) {

                res.status(500).json({ status: false, message: 'Pls contact database administrator' })
            }
            else {
                res.status(200).json({ status: true, message: 'category submitted successfully ' })
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Pls contact database administrator' })
    }
})

router.get("/display_all_category", function (req, res) {
    try {
        pool.query("select CAT.*,COM.companyname,COM.companyid from category CAT,company COM where CAT.companyid=COM.companyid", function (error, result) {
            if (error) {
                res.status(500).json({ status: false, message: 'Pls contact database administrator' })
            }
            else {
                res.status(200).json({ data: result, status: true, message: 'Successfull' })
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Pls contact database administrator' })
    }
})

router.post('/edit_new_category', function (req, res, next) {
    try {

        console.log(req.body)
        pool.query("update category set companyid=?, categoryname=? where categoryid=?", [req.body.companyid, req.body.categoryname, req.body.categoryid], function (error, result) {

            if (error) {
                res.status(500).json({ status: false, message: 'Pls contact database administrator' })
            }
            else {
                res.status(200).json({ status: true, message: 'category Edited successfully ' })
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Pls contact database administrator' })
    }
})

router.post('/delete_new_category', function (req, res, next) {
    try {

        console.log(req.body)
        pool.query("delete from category  where categoryid=?", [req.body.categoryid], function (error, result) {

            if (error) {
                res.status(500).json({ status: false, message: 'Pls contact database administrator' })
            }
            else {
                res.status(200).json({ status: true, message: 'category Deleted successfully ' })
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Pls contact database administrator' })
    }
})

router.post('/edit_category_icon', upload.single("icon"), function (req, res, next) {
    try {
        
        console.log(req.body)
        console.log(req.file)
        pool.query("update category set icon=? where categoryid=?", [req.file.filename, req.body.categoryid], function (error, result) {
            if (error) {
            
                res.status(500).json({ status: false, message: "Please contact database administrator" })
            }
            else {
                res.status(200).json({ status: true, message: "Icon Edited successfully" })
            }
        })
    }
    catch (e) {
    
        res.status(500).json({ status: false, message: "Server Error" })
    }
})
router.post("/display_all_category_by_companyid", function (req, res) {
    try {
        pool.query("select CAT.*,COM.companyname,COM.companyid from category CAT,company COM where CAT.companyid=COM.companyid and CAT.companyid=?",[req.body.companyid], function (error, result) {
            if (error) {
                res.status(500).json({ status: false, message: 'Pls contact database administrator' })
            }
            else {
                res.status(200).json({ data: result, status: true, message: 'Successfull' })
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Pls contact database administrator' })
    }
})


module.exports = router;