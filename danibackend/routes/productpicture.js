var express = require('express');
var router = express.Router();
var pool = require('./pool');

router.get('/search_product_name', function (req, res, next) {
    pool.query(
        "SELECT ROW_NUMBER() OVER (ORDER BY title) AS id, title FROM (SELECT products.title AS title FROM products UNION SELECT category.categoryname AS title FROM category) AS combined",
        function (error, result) {
            if (error) {
                return res.status(500).json({ error: error, status: false, message: 'Pls contact database administrator' });
            } else {
                return res.status(200).json({ status: true, data: result, message: 'success' });
            }
        }
    );
});

module.exports = router;