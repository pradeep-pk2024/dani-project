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
        }
    );
});

router.post('/searching_product', function (req, res, next) {
    q= `select products.*,category.* from products,category where products.categoryid=category.categoryid and (category.categoryid in  (select products.categoryid from products) or products.title like '%${req.body.pattern}%')`
    pool.query(q, function (error, result) {
            if (error) {
                console.log(error)
                return res.status(500).json({ error: error, status: false, message: 'Pls contact database administrator' });
            } else {
                return res.status(200).json({ status: true, data: result, message: 'success' });
            }
        }
    );
});

module.exports = router;