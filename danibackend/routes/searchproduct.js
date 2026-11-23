var express = require('express');
var router = express.Router();
var pool = require('./pool');

router.get('/search_by_product', function (req, res, next) {
    pool.query("select row_number() over (order by title) as id, title from (select products.title as title from products union select category.categoryname as title from category) as combined", function (error, result) {
        if (error) {
            return res.status(500).json({ error: error, status: false, message: 'Pls contact database administrator' });
        } else {
            return res.status(200).json({ status: true, data: result, message: 'success' });
        }
    });
});

router.post('/searching_product', function (req, res, next) {
    q = `select products.*,category.* from products,category where (products.categoryid=category.categoryid) and (category.categoryname like '%${req.body.pattern}%'  or products.title like '%${req.body.pattern}%')`
    pool.query(q, function (error, result) {
        if (error) {

            return res.status(500).json({ error: error, status: false, message: 'Pls contact database administrator' });
        } else {
            return res.status(200).json({ status: true, data: result, message: 'success' });
        }
    }
    );
});

router.post('/edit_customer', function (req, res, next) {

    pool.query('update customers set customername=?,dob=? where mobileno=?', [req.body.customername, req.body.dob, req.body.mobileno], function (error, result) {
        if (error) {

            return res.status(500).json({ error: error, status: false, message: 'Pls contact database administrator' });
        } else {
            return res.status(200).json({ status: true, data: [], message: 'Customer Name Edit' });
        }
    }
    );
});

router.post('/generate_bill', function (req, res, next) {

    if (req.body.mobileno.length == 0) {
        var customerid = 1
        console.log("Anonymous Customer:", customerid)
        insert_bill(req, res, customerid)
    }
    else {

        pool.query("select *  from customers where mobileno=?", [req.body.mobileno], function (error, result) {
            if (error) {
                console.log(error)
                return res.status(500).json({ error: error, status: false, message: 'Pls contact database admin..' })
            }
            else {
                if (result.length == 0) {
                    pool.query("insert into customers(mobileno,dob,customername) values(?,?,?)", [req.body.mobileno, req.body.dob, req.body.customername], function (err, result2) {
                        if (err) {
                            return res.status(500).json({ error: err, status: false, message: 'Pls contact database admin..' })
                        }
                        else {

                            var customerid = result2.insertId
                            console.log("New Customer:", customerid)
                            insert_bill(req, res, customerid)
                        }
                    })
                }
                else {
                    var customerid = result[0].customerid
                    console.log("Old Customer:", customerid)
                    insert_bill(req, res, customerid)

                }

            }
        })
    }

})

function insert_bill(req, res, customerid) {
    pool.query('insert into bill(billdate,billtime,customerid,paymentmode) values(?,?,?,?)', [req.body.billdate, req.body.billtime, customerid, req.body.payment], function (bill_err, bill_res) {
        if (bill_err) {
            console.log(bill_err)
            return res.status(500).json({ error: bill_err, status: false, message: 'Pls contact database admin..' })
        }
        else {
            billno = bill_res.insertId
            console.log("BillNo", billno)
            insert_bill_details(req, res, billno)
        }


    })

}

function insert_bill_details(req, res, billno) {

    const cart = req.body.cart || [];

    if (cart.length === 0) {
        return res.status(400).json({
            status: false,
            message: 'Cart is empty or missing'
        });
    }

    pool.query('insert into billing_details (billno, productid, title, price, offerprice, amount, qty,gst) values ?', [cart.map((item) => {
        return [billno, item.productid, item.title, item.price, item.offerprice, item.amount, item.qty, item.gst]

    })], function (billing_error, billing_result) {
        if (billing_error) {
            console.log(billing_error)
            return res.status(500).json({ error: billing_error, status: false, message: 'Pls contact database admin..' })
        }
        else {
            res.status(200).json({ status: true, data: { billdetails: req.body, billno }, message: 'success' })
        }


    })

}
router.post('/search_mobileno', function (req, res, next) {
    pool.query("select *  from customers where mobileno=?", [req.body.mobileno], function (error, result) {
        if (error) {
            console.log(error)
            return res.status(500).json({ error: error, status: -1, message: 'Pls contact database admin..' })
        }
        else {
            if (result.length == 0) {
                return res.status(200).json({ data: 'New Customer', status: 0, message: 'Success' })
            }
            else {
                return res.status(200).json({ data: result[0], status: 1, message: 'success' })
            }
        }
    })
})

router.post('/search_bill_by_no', function (req, res, next) {
    pool.query("select * from bill where billno=?", [req.body.billno], function (error, billResult) {
        if (error) {
            console.log(error)
            return res.status(500).json({ error: error, status: false, message: 'Pls contact database admin..' })
        }
        else {
            if (billResult.length == 0) {
                return res.status(200).json({ data: [], status: 0, message: 'Bill Not Found' })
            }
            else {
                pool.query("select * from billing_details where billno=?", [req.body.billno], function (error2, detailsResult) {
                    if (error2) {
                        console.log(error2)
                        return res.status(500).json({ error: error2, status: false, message: 'Pls contact database admin..' })
                    }
                    else {
                        return res.status(200).json({ status: 1, data: { bill: billResult[0], cart: detailsResult }, message: 'success' })
                    }
                })
            }
        }
    })
})

router.post('/update_bill', function (req, res, next) {
    const { billno, cart } = req.body;

    if (!billno) {
        return res.status(400).json({ status: false, message: 'Bill number is missing' });
    }

    if (cart.length === 0) {
        pool.query("DELETE FROM billing_details WHERE billno = ?", [billno], function (err) {
            if (err)
                return res.status(500).json({ status: false, message: 'Error deleting bill items' });

            return res.status(200).json({ status: true, message: 'All items removed from Bill' });
        });
        return;
    }

    var productIds = cart.map(item => item.productid);

    var deleteQuery = "DELETE FROM billing_details WHERE billno = ? AND productid NOT IN (?)";

    pool.query(deleteQuery, [billno, productIds], function (delError, delResult) {
        if (delError) {
            console.log(delError);
            return res.status(500).json({ status: false, message: 'Failed to delete removed items' });
        }

        const updatePromises = cart.map((item) => {
            return new Promise((resolve, reject) => {
                pool.query(
                    "UPDATE billing_details SET qty = ?, amount = ? WHERE billno = ? AND productid = ?",
                    [item.qty, item.amount, billno, item.productid],
                    function (error, result) {
                        if (error) reject(error);
                        else resolve(result);
                    }
                );
            });
        });

        Promise.all(updatePromises)
            .then(() => {
                return res.status(200).json({ status: true, message: 'Bill Updated Successfully' });
            })
            .catch((error) => {
                console.log("Update Error: ", error);
                return res.status(500).json({ status: false, message: 'Failed to update bill' });
            });
    });
});


// ======================================================
// SEARCH BILL
// Search By: Bill No / Mobile No / Customer Name
// ======================================================

router.post('/search_bill', function (req, res, next) {

    var searchtype = req.body.searchtype;
    var searchvalue = req.body.searchvalue;

    if (!searchtype || !searchvalue || searchvalue.trim().length == 0) {
        return res.status(200).json({
            status: false,
            data: [],
            message: 'Please enter search value'
        });
    }

    var q = '';
    var values = [];

    if (searchtype == 'billno') {
        q = `
            select bill.*, customers.customername, customers.mobileno
            from bill, customers
            where bill.customerid = customers.customerid
            and bill.billno = ?
        `;
        values = [searchvalue.trim()];
    }
    else if (searchtype == 'mobileno') {
        q = `
            select bill.*, customers.customername, customers.mobileno
            from bill, customers
            where bill.customerid = customers.customerid
            and customers.mobileno like ?
            order by bill.billno desc
        `;
        values = ['%' + searchvalue.trim() + '%'];
    }
    else if (searchtype == 'customername') {
        q = `
            select bill.*, customers.customername, customers.mobileno
            from bill, customers
            where bill.customerid = customers.customerid
            and customers.customername like ?
            order by bill.billno desc
        `;
        values = ['%' + searchvalue.trim() + '%'];
    }
    else {
        return res.status(200).json({
            status: false,
            data: [],
            message: 'Invalid search type'
        });
    }

    pool.query(q, values, function (error, billResult) {

        if (error) {
            console.log(error);
            return res.status(500).json({
                error: error,
                status: false,
                message: 'Pls contact database admin'
            });
        }
        else if (billResult.length == 0) {
            return res.status(200).json({
                status: false,
                data: [],
                message: 'Bill Not Found'
            });
        }
        else {
            // Latest matching bill
            var billno = billResult[0].billno;

            pool.query(
                "select * from billing_details where billno=?",
                [billno],
                function (error2, detailsResult) {

                    if (error2) {
                        console.log(error2);
                        return res.status(500).json({
                            error: error2,
                            status: false,
                            message: 'Pls contact database admin'
                        });
                    }
                    else {
                        return res.status(200).json({
                            status: true,
                            data: {
                                bill: billResult[0],
                                cart: detailsResult
                            },
                            message: 'Bill Found Successfully'
                        });
                    }
                }
            );
        }
    });
});


// ================= SEARCH BILL BY BILL NO =================

router.post('/search_bill', function (req, res) {

    var searchtype = req.body.searchtype;
    var searchvalue = req.body.searchvalue;

    // Only Bill No search is allowed
    if (searchtype !== "billno" || !searchvalue) {
        return res.json({
            status: false,
            message: "Please Enter Bill No"
        });
    }

    var billno = searchvalue.toString().trim();

    pool.query(
        `SELECT b.*, c.customername, c.mobileno
         FROM bill b
         LEFT JOIN customers c
         ON b.customerid = c.customerid
         WHERE b.billno = ?`,
        [billno],
        function (error, billResult) {

            if (error) {
                console.log("SEARCH BILL QUERY ERROR:", error);
                return res.json({
                    status: false,
                    message: "Database Error"
                });
            }

            if (billResult.length === 0) {
                return res.json({
                    status: false,
                    message: "Bill Not Found"
                });
            }

            pool.query(
                `SELECT *
                 FROM billing_details
                 WHERE billno = ?`,
                [billno],
                function (error, cartResult) {

                    if (error) {
                        console.log("BILL DETAILS QUERY ERROR:", error);
                        return res.json({
                            status: false,
                            message: "Database Error"
                        });
                    }

                    return res.json({
                        status: true,
                        message: "Bill Found Successfully",
                        data: {
                            bill: billResult[0],
                            cart: cartResult
                        }
                    });
                }
            );
        }
    );
});


// ================= DELETE BILL BY BILL NO =================

router.post('/delete_bill', function (req, res) {

    var billno = req.body.billno;

    if (!billno) {
        return res.json({
            status: false,
            message: "Please Enter Bill No"
        });
    }

    pool.query(
        `SELECT billno FROM bill WHERE billno = ?`,
        [billno],
        function (error, billResult) {

            if (error) {
                console.log("CHECK BILL ERROR:", error);
                return res.json({
                    status: false,
                    message: "Database Error"
                });
            }

            if (billResult.length === 0) {
                return res.json({
                    status: false,
                    message: "Bill Not Found"
                });
            }

            pool.query(
                `DELETE FROM billing_details WHERE billno = ?`,
                [billno],
                function (error) {

                    if (error) {
                        console.log("DELETE BILL DETAILS ERROR:", error);
                        return res.json({
                            status: false,
                            message: "Unable To Delete Bill Details"
                        });
                    }

                    pool.query(
                        `DELETE FROM bill WHERE billno = ?`,
                        [billno],
                        function (error) {

                            if (error) {
                                console.log("DELETE BILL ERROR:", error);
                                return res.json({
                                    status: false,
                                    message: "Unable To Delete Bill"
                                });
                            }

                            return res.json({
                                status: true,
                                message: "Bill Deleted Successfully"
                            });
                        }
                    );
                }
            );
        }
    );
});


module.exports = router;