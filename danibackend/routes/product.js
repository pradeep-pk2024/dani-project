var express = require('express');
var router = express.Router();
var pool = require("./pool");
var upload = require("./multer");


router.post('/submit_new_product', upload.single("picture"), function (req, res) {
    try {
        pool.query(" insert into products (companyid, categoryid, subcategoryid, colorid, size, dimension, title, gender, price, offerprice, description, rating, picture, gst) values (?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            [req.body.companyid, req.body.categoryid, req.body.subcategoryid, req.body.colorid, req.body.size, req.body.dimension, req.body.title, req.body.gender, req.body.price, req.body.offerprice, req.body.description, req.body.rating,req.file ? req.file.filename:'',Number(req.body.gst) || 0],
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: "Please contact database administrator" })
                } else {
                    res.status(200).json({ status: true, message: "Product added successfully" })
                }
            }
        )
    } catch (e) {
        res.status(500).json({ status: false, message: "Server error" })
    }
})

router.get("/display_all_product", function (req, res) {
    try {
        pool.query("select p.*, com.companyname, cat.categoryname, sub.subcategoryname, c.color from products p left join company com ON p.companyid = com.companyid left join category cat ON p.categoryid = cat.categoryid left join subcategory sub ON p.subcategoryid = sub.subcategoryid left join colors c ON p.colorid = c.colorid order by p.productid DESC",
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: "Database error" })
                } else {
                    res.status(200).json({ data: result, status: true })
                }
            }
        )
    } catch (e) {
        res.status(500).json({ status: false, message: "Server error" });
    }
})

router.post('/edit_product', function (req, res) {
    try {
        pool.query("update products set companyid = ?, categoryid = ?, subcategoryid = ?, colorid = ?, size = ?, dimension = ?, title = ?, gender = ?, price = ?, offerprice = ?, description = ?, rating = ? where productid = ?",
            [req.body.companyid, req.body.categoryid, req.body.subcategoryid, req.body.colorid, req.body.size, req.body.dimension, req.body.title, req.body.gender, req.body.price, req.body.offerprice, req.body.description, req.body.rating, req.body.productid],
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: "Database error" });
                } else {
                    res.status(200).json({ status: true, message: "Product updated successfully" });
                }
            }
        )
    } catch (e) {
        res.status(500).json({ status: false, message: "Server error" });
    }
})

router.post('/delete_product', function (req, res) {
    try {
        pool.query(" delete from products where productid = ?", [req.body.productid], function (error, result) {
            if (error) {
                res.status(500).json({ status: false, message: "Database error" });
            } else {
                res.status(200).json({ status: true, message: "Product deleted successfully" });
            }
        }
        )
    } catch (e) {
        res.status(500).json({ status: false, message: "Server error" });
    }
})

router.post('/edit_product_picture', upload.single("picture"), function (req, res) {
    try {
        pool.query(" update products set picture = ? where productid = ?",
            [req.file ? req.file.filename : null, req.body.productid],
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: "Database error" });
                } else {
                    res.status(200).json({ status: true, message: "Product picture updated successfully" });
                }
            }
        );
    } catch (e) {
        res.status(500).json({ status: false, message: "Server error" });
    }
});

router.post("/display_product_by_id", function (req, res) {
    try {
        pool.query("select p.*, com.companyname, cat.categoryname, sub.subcategoryname, c.color from products p left join company com ON p.companyid = com.companyid left join category cat ON p.categoryid = cat.categoryid left join subcategory sub ON p.subcategoryid = sub.subcategoryid left join colors c ON p.colorid = c.colorid where p.productid=? order by p.productid DESC ", [req.body.productid],
            function (error, result) {
                if (error) {
                    res.status(500).json({ status: false, message: "Database error" })
                } else {
                    if (result.length == 1)
                        res.status(200).json({ data: result[0], status: true, message: "Successfuly" })
                    else
                        res.status(200).json({ data:[], status: false, message: "Product Not Exist" })
                }
            }
        )
    } catch (e) {
        res.status(500).json({ status: false, message: "Server error" });
    }
})

module.exports = router;