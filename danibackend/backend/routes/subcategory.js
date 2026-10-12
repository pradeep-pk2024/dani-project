var express = require('express');
var router = express.Router();
var pool = require("./pool");
var upload = require("./multer");


router.post('/submit_new_subcategory', upload.single("icon"), function (req, res, next) {
    try {
        console.log(req.body);
        console.log(req.file);
        pool.query(" insert into subcategory (companyid, categoryid, subcategoryname, icon)  values (?, ?, ?, ?)",
            [req.body.companyid, req.body.categoryid, req.body.subcategoryname, req.file.filename],
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: 'Please contact database administrator' });
                } else {
                    res.status(200).json({ status: true, message: 'Subcategory submitted successfully' });
                }
            }
        );
    } catch (e) {
        res.status(500).json({ status: false, message: 'Please contact database administrator' });
    }
});


router.get('/display_all_subcategory', function (req, res) {
    try {
        pool.query(" select SUB.*, COM.companyname, CAT.categoryname FROM subcategory SUB, company COM, category CAT where SUB.companyid = COM.companyid and SUB.categoryid = CAT.categoryid",
            function (error, result) {
                if (error) {
                    console.error("Database Error:", error);
                    res.status(500).json({ status: false, message: 'Please contact database administrator' });
                } else {
                    res.status(200).json({ data: result, status: true, message: 'Successful' });
                }
            }
        );
    } catch (e) {
        res.status(500).json({ status: false, message: 'Please contact database administrator' });
    }
});


router.post('/edit_new_subcategory', function (req, res, next) {
    try {
        console.log(req.body);
        pool.query(" update subcategory set companyid=?, categoryid=?, subcategoryname=? where subcategoryid=?",
            [req.body.companyid, req.body.categoryid, req.body.subcategoryname, req.body.subcategoryid],
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: 'Please contact database administrator' });
                } else {
                    res.status(200).json({ status: true, message: 'Subcategory Edited successfully' });
                }
            }
        );
    } catch (e) {
        res.status(500).json({ status: false, message: 'Please contact database administrator' });
    }
});


router.post('/delete_new_subcategory', function (req, res, next) {
    try {
        console.log(req.body);
        pool.query(" delete from subcategory where subcategoryid=?",
            [req.body.subcategoryid],
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: 'Please contact database administrator' });
                } else {
                    res.status(200).json({ status: true, message: 'Subcategory Deleted successfully' });
                }
            }
        );
    } catch (e) {
        res.status(500).json({ status: false, message: 'Please contact database administrator' });
    }
});


router.post('/edit_subcategory_icon', upload.single("icon"), function (req, res, next) {
    try {
        pool.query("update subcategory SET icon=? where subcategoryid=?",
            [req.file.filename, req.body.subcategoryid],
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: "Please contact database administrator" });
                } else {
                    res.status(200).json({ status: true, message: "Icon Edited successfully" });
                }
            }
        );
    } catch (e) {
        res.status(500).json({ status: false, message: "Server Error" });
    }
});

router.post('/display_all_subcategory_by_categoryid', function (req, res) {
    try {
        pool.query("select SC.*, CAT.categoryname, CAT.categoryid, COM.companyname, COM.companyid from subcategory SC, category CAT, company COM where SC.categoryid=CAT.categoryid and CAT.companyid=COM.companyid and SC.categoryid=?", [req.body.categoryid], function (error, result) {
            if (error) {
                res.status(500).json({ status: false, message: 'Please contact database administrator' })
            }
            else {
                res.status(200).json({ data: result, status: true, message: 'Successful' })
            }
        })
    }
    catch (e) {
        res.status(500).json({ status: false, message: 'Please contact database administrator' })
    }
})

module.exports = router;