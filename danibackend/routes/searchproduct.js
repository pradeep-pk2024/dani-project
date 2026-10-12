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

router.post('/generate_bill', function (req, res, next) {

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

})

function insert_bill(req, res, customerid) {
    pool.query('insert into bill(billdate,billtime,customerid) values(?,?,?)', [req.body.billdate, req.body.billtime, customerid], function (bill_err, bill_res) {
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
    console.log('📦 FULL BODY RECEIVED:', JSON.stringify(req.body, null, 2));   
    console.log('📦 CART:', req.body.cart);                                     
    console.log('📦 CART TYPE:', typeof req.body.cart);                         

    const cart = req.body.cart || [];

    if (cart.length === 0) {
        return res.status(400).json({
            status: false,
            message: 'Cart is empty or missing'
        });
    }

    pool.query('insert into billing_details (billno, productid, title, price, offerprice, amount, qty) values ?', [cart.map((item) => {
        return [billno, item.productid, item.title, item.price, item.offerprice, item.amount, item.qty]

    })], function (billing_error, billing_result) {
        if (billing_error) {
            console.log(billing_error)
            return res.status(500).json({ error: billing_error, status: false, message: 'Pls contact database admin..' })
        }
        else {
            res.status(200).json({ status: true, data: [], message: 'success' })
        }


    })

}

module.exports = router;