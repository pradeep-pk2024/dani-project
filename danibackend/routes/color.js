var express = require('express');
var router = express.Router();
var pool = require("./pool");

router.post('/submit_new_color', function (req, res) {
    try {
        pool.query(" insert into colors (companyid, categoryid, subcategoryid, color) values (?,?,?,?)", [req.body.companyid, req.body.categoryid, req.body.subcategoryid, req.body.color], function (error, result) {
            if (error) {
                res.status(500).json({ status: false, message: "Please contact database administrator" });
            } else {
                res.status(200).json({ status: true, message: "Color added successfully" });
            }
        }
        );
    } catch (e) {

        res.status(500).json({ status: false, message: "Server error" });
    }
});

router.get("/display_all_color", function (req, res) {
    try {
        pool.query("select c.*, com.companyname, cat.categoryname, sub.subcategoryname from colors c, company com, category cat, subcategory sub where c.companyid = com.companyid and c.categoryid = cat.categoryid and c.subcategoryid = sub.subcategoryid", function (error, result) {
            if (error) {
                res.status(500).json({ status: false, message: "Database error" });
            } else {
                res.status(200).json({ data: result, status: true });
            }
        }
        );
    } catch (e) {
        res.status(500).json({ status: false, message: "Server error" });
    }
});

router.post('/edit_new_color', function (req, res) {

    try {
        pool.query("update colors set companyid=?, categoryid=?, subcategoryid=?, color=? where colorid=?", [req.body.companyid, req.body.categoryid, req.body.subcategoryid, req.body.color, req.body.colorid], function (error, result) {
            if (error) {
                res.status(500).json({ status: false, message: "Database error" });
            } else {
                res.status(200).json({ status: true, message: "Color updated successfully" });
            }
        }
        );
    } catch (e) {
        res.status(500).json({ status: false, message: "Server error" });
    }
});

router.post('/delete_new_color', function (req, res) {

    try {
        pool.query("delete from colors where colorid=?", [req.body.colorid], function (error, result) {
            if (error) {

                res.status(500).json({ status: false, message: "Database error" });
            } else {
                res.status(200).json({ status: true, message: "Color deleted successfully" });
            }
        }
        );
    } catch (e) {

        res.status(500).json({ status: false, message: "Server error" });
    }
});

router.post('/display_all_color_by_subcategoryid', function (req, res) {
    try {
        pool.query(" select c.*, com.companyname, cat.categoryname, sub.subcategoryname from colors c, company com, category cat, subcategory sub where c.companyid = com.companyid and c.categoryid = cat.categoryid and c.subcategoryid = sub.subcategoryid and c.subcategoryid = ?",[req.body.subcategoryid],function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: "Database error" });
                } else {
                    res.status(200).json({ data: result, status: true });
                }
            }
        );
    } catch (e) {
        
        res.status(500).json({ status: false, message: "Server error" });
    }
});
module.exports = router;