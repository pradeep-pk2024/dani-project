
const express = require("express");
const router = express.Router();
const pool = require("./pool");

const db = pool.promise();

async function getColumns(tableName) {
    const [rows] = await db.query(
        `SHOW COLUMNS FROM \`${tableName}\``
    );
    return rows.map((row) => row.Field);
}

function pickColumn(columns, candidates) {
    return candidates.find((name) => columns.includes(name)) || null;
}

function safeColumn(alias, column, fallback = "NULL") {
    return column ? `${alias}.\`${column}\`` : fallback;
}

function detectDevice(userAgent = "") {
    const ua = userAgent.toLowerCase();

    if (/ipad|tablet|kindle|playbook/.test(ua)) {
        return "Tablet";
    }

    if (/mobile|iphone|ipod|android/.test(ua)) {
        // Android tablets ko Mobile classify hone se bachao.
        if (/android/.test(ua) && !/mobile/.test(ua)) {
            return "Tablet";
        }

        return "Mobile";
    }

    return "Desktop";
}

// Record a website visit
router.post("/track-visitor", async (req, res) => {
    try {
        const deviceType = detectDevice(
            req.headers["user-agent"] || ""
        );

        await db.query(
            "INSERT INTO website_visitors (device_type) VALUES (?)",
            [deviceType]
        );

        res.json({
            success: true,
            deviceType
        });
    } catch (error) {
        console.error("Visitor tracking error:", error);

        res.status(500).json({
            success: false,
            message: "Visitor track nahi ho saka."
        });
    }
});


router.get("/summary", async (req, res) => {
    try {
        const [
            companyColumns,
            categoryColumns,
            subcategoryColumns,
            colorColumns,
            productColumns,
            customerColumns,
            billColumns,
            detailColumns
        ] = await Promise.all([
            getColumns("company"),
            getColumns("category"),
            getColumns("subcategory"),
            getColumns("colors"),
            getColumns("products"),
            getColumns("customers"),
            getColumns("bill"),
            getColumns("billing_details")
        ]);

        const companyId = pickColumn(companyColumns, ["companyid", "company_id", "id"]);
        const categoryId = pickColumn(categoryColumns, ["categoryid", "category_id", "id"]);
        const categoryName = pickColumn(categoryColumns, ["categoryname", "category_name", "name", "title"]);
        const subcategoryId = pickColumn(subcategoryColumns, ["subcategoryid", "subcategory_id", "id"]);
        const subcategoryName = pickColumn(subcategoryColumns, ["subcategoryname", "subcategory_name", "name", "title"]);
        const colorId = pickColumn(colorColumns, ["colorid", "color_id", "id"]);
        const colorName = pickColumn(colorColumns, ["color", "colorname", "color_name", "name", "title"]);

        const productId = pickColumn(productColumns, ["productid", "product_id", "id"]);
        const productTitle = pickColumn(productColumns, ["title", "productname", "product_name", "name"]);
        const productPrice = pickColumn(productColumns, ["offerprice", "price"]);
        const productPicture = pickColumn(productColumns, ["picture","productpicture", "product_picture", "image","productimage", "product_image"]);

        const customerId = pickColumn(customerColumns, ["customerid", "customer_id", "id"]);
        const customerName = pickColumn(customerColumns, ["customername", "customer_name", "fullname", "full_name", "name"]);

        const billNo = pickColumn(billColumns, ["billno", "bill_no"]);
        const billDate = pickColumn(billColumns, ["billdate", "bill_date"]);
        const billTime = pickColumn(billColumns, ["billtime", "bill_time"]);
        const billCustomerId = pickColumn(billColumns, ["customerid", "customer_id"]);

        const detailBillNo = pickColumn(detailColumns, ["billno", "bill_no"]);
        const detailAmount = pickColumn(detailColumns, ["amount", "total", "totalamount", "total_amount"]);
        const detailProductId = pickColumn(detailColumns, ["productid", "product_id"]);
        const detailTitle = pickColumn(detailColumns, ["title"]);
        const detailQty = pickColumn(detailColumns, ["qty", "quantity"]);

        if (!billNo || !billDate || !detailBillNo || !detailAmount) {
            throw new Error(
                "Required bill/billing_details columns nahi mile. SHOW COLUMNS se schema check karein."
            );
        }

        const countTable = async (table) => {
            const [rows] = await db.query(
                `SELECT COUNT(*) AS total FROM \`${table}\``
            );
            return Number(rows[0].total || 0);
        };

        const [
            companyCount,
            categoryCount,
            subcategoryCount,
            colorCount,
            productCount,
            customerCount,
            billCount
        ] = await Promise.all([
            countTable("company"),
            countTable("category"),
            countTable("subcategory"),
            countTable("colors"),
            countTable("products"),
            countTable("customers"),
            countTable("bill")
        ]);

        // Date string database mein YYYY/MM/DD format mein stored hai.
        const dateExpression =
            `STR_TO_DATE(b.\`${billDate}\`, '%Y/%m/%d')`;

        const [monthlyRows] = await db.query(`
    SELECT
        DATE_FORMAT(months.month_date, '%b %Y') AS monthLabel,
        DATE_FORMAT(months.month_date, '%Y-%m') AS monthKey,
        COALESCE(order_totals.order_count, 0) AS orders,
        COALESCE(sales_totals.sales_total, 0) AS sales

    FROM (
        SELECT
            DATE_FORMAT(
                DATE_SUB(
                    CURDATE(),
                    INTERVAL seq.month_offset MONTH
                ),
                '%Y-%m-01'
            ) AS month_date
        FROM (
            SELECT 5 AS month_offset
            UNION ALL SELECT 4
            UNION ALL SELECT 3
            UNION ALL SELECT 2
            UNION ALL SELECT 1
            UNION ALL SELECT 0
        ) seq
    ) months

    LEFT JOIN (
        SELECT
            DATE_FORMAT(
                ${dateExpression},
                '%Y-%m-01'
            ) AS month_key,
            COUNT(*) AS order_count
        FROM bill b
        WHERE ${dateExpression} >= DATE_FORMAT(
            DATE_SUB(CURDATE(), INTERVAL 5 MONTH),
            '%Y-%m-01'
        )
        GROUP BY DATE_FORMAT(
            ${dateExpression},
            '%Y-%m-01'
        )
    ) order_totals
        ON order_totals.month_key = months.month_date

    LEFT JOIN (
        SELECT
            DATE_FORMAT(
                STR_TO_DATE(b2.billdate, '%Y/%m/%d'),
                '%Y-%m-01'
            ) AS month_key,
            SUM(bd.amount) AS sales_total
        FROM billing_details bd
        INNER JOIN bill b2
            ON b2.billno = bd.billno
        GROUP BY DATE_FORMAT(
            STR_TO_DATE(b2.billdate, '%Y/%m/%d'),
            '%Y-%m-01'
        )
    ) sales_totals
        ON sales_totals.month_key = months.month_date

    ORDER BY months.month_date ASC
`);

        const salesTotal = monthlyRows.reduce(
            (sum, row) => sum + Number(row.sales || 0),
            0
        );

        const getChangePercent = (current, previous) => {
            current = Number(current || 0);
            previous = Number(previous || 0);

            if (previous === 0) return null;

            return Number(
                (((current - previous) / previous) * 100).toFixed(1)
            );
        };

        // Last 6 months ke real database values.
        const orderTrend = monthlyRows.map((row) => Number(row.orders || 0));
        const salesTrend = monthlyRows.map((row) => Number(row.sales || 0));

        // Current month aur previous month ke values.
        const currentMonth = monthlyRows[monthlyRows.length - 1] || {};
        const previousMonth = monthlyRows[monthlyRows.length - 2] || {};

        const ordersChangePercent = getChangePercent(
            currentMonth.orders,
            previousMonth.orders
        );

        const salesChangePercent = getChangePercent(
            currentMonth.sales,
            previousMonth.sales
        );
        console.log("Current month orders:", currentMonth.orders);
        console.log("Previous month orders:", previousMonth.orders);
        console.log("Orders change %:", ordersChangePercent);

        console.log("Current month sales:", currentMonth.sales);
        console.log("Previous month sales:", previousMonth.sales);
        console.log("Sales change %:", salesChangePercent);


        const [allSalesRows] = await db.query(`
            SELECT COALESCE(SUM(\`${detailAmount}\`), 0) AS totalSales
            FROM billing_details
        `);
        const totalSales = Number(allSalesRows[0].totalSales || 0);

        const [latestOrderRows] = await db.query(`
            SELECT
                b.\`${billNo}\` AS id,
                ${customerName ? `c.\`${customerName}\`` : "NULL"} AS customer,
                b.\`${billDate}\` AS billDate,
                ${billTime ? `b.\`${billTime}\`` : "NULL"} AS billTime,
                COALESCE(SUM(bd.\`${detailAmount}\`), 0) AS amount
            FROM bill b
            LEFT JOIN billing_details bd
                ON bd.\`${detailBillNo}\` = b.\`${billNo}\`
            ${customerId && billCustomerId
                ? `LEFT JOIN customers c ON c.\`${customerId}\` = b.\`${billCustomerId}\``
                : ""}
            GROUP BY
                b.\`${billNo}\`,
                ${customerName ? `c.\`${customerName}\`,` : ""}
                b.\`${billDate}\`
                ${billTime ? `, b.\`${billTime}\`` : ""}
            ORDER BY STR_TO_DATE(b.\`${billDate}\`, '%Y/%m/%d') DESC
                ${billTime ? `, b.\`${billTime}\` DESC` : ""}
            LIMIT 5
        `);

        const [latestProductRows] = await db.query(`
            SELECT
                p.\`${productId}\` AS id,
                ${safeColumn("p", productTitle, "''")} AS name,
                ${safeColumn("p", productPrice, "0")} AS price,
                ${safeColumn("p", productPicture)} AS picture,
                ${categoryId && productColumns.includes("categoryid")
                ? `c.\`${categoryName}\``
                : "NULL"} AS category,
                ${subcategoryId && productColumns.includes("subcategoryid")
                ? `sc.\`${subcategoryName}\``
                : "NULL"} AS subcategory,
                ${colorId && productColumns.includes("colorid")
                ? `cl.\`${colorName}\``
                : "NULL"} AS color
            FROM products p
            ${categoryId && productColumns.includes("categoryid") && categoryName
                ? `LEFT JOIN category c ON c.\`${categoryId}\` = p.categoryid`
                : ""}
            ${subcategoryId && productColumns.includes("subcategoryid") && subcategoryName
                ? `LEFT JOIN subcategory sc ON sc.\`${subcategoryId}\` = p.subcategoryid`
                : ""}
            ${colorId && productColumns.includes("colorid") && colorName
                ? `LEFT JOIN colors cl ON cl.\`${colorId}\` = p.colorid`
                : ""}
            ${productId ? `ORDER BY p.\`${productId}\` DESC` : ""}
            LIMIT 5
        `);

        const [categoryRows] = await db.query(`
            SELECT
                ${categoryName ? `c.\`${categoryName}\`` : "CAST(c.`" + categoryId + "` AS CHAR)"} AS label,
                COUNT(p.\`${productId}\`) AS value
            FROM category c
            LEFT JOIN products p ON p.categoryid = c.\`${categoryId}\`
            GROUP BY c.\`${categoryId}\`
                ${categoryName ? `, c.\`${categoryName}\`` : ""}
            ORDER BY value DESC
            LIMIT 5
        `);


        const stats = [
            {
                title: "Total Orders",
                value: billCount,
                changePercent: ordersChangePercent,
                sparkline: orderTrend,
                icon: "🛒",
                tone: "blue"
            },
            {
                title: "Total Products",
                value: productCount,
                changePercent: null,
                sparkline: [],
                icon: "📦",
                tone: "green"
            },
            {
                title: "Total Customers",
                value: customerCount,
                changePercent: null,
                sparkline: [],
                icon: "♙",
                tone: "orange"
            },
            {
                title: "Total Sales",
                value: totalSales,
                changePercent: salesChangePercent,
                sparkline: salesTrend,
                icon: "₹",
                tone: "teal"
            }
        ];

        const quickStats = [
            { title: "Companies", value: companyCount, icon: "▦", tone: "purple", path: "/dashboard/companyinterface" },
            { title: "Categories", value: categoryCount, icon: "▦", tone: "blue", path: "/dashboard/categoryinterface" },
            { title: "Subcategories", value: subcategoryCount, icon: "♧", tone: "green", path: "/dashboard/subcategoryinterface" },
            { title: "Colors", value: colorCount, icon: "◉", tone: "orange", path: "/dashboard/colorinterface" }
        ];

        res.json({
            success: true,
            data: {
                stats,
                monthLabels: monthlyRows.map((row) => row.monthLabel),
                monthlyOrders: monthlyRows.map((row) => Number(row.orders || 0)),
                sales: monthlyRows.map((row) => Number(row.sales || 0)),
                traffic: [],
                quickStats,
                products: latestProductRows.map((product) => ({
                    id: product.id,
                    name: product.name || "Unnamed product",
                    category: product.category || "—",
                    subcategory: product.subcategory || "—",
                    color: product.color || "—",
                    price: Number(product.price || 0),
                    picture: product.picture || null
                })),
                orders: latestOrderRows.map((order) => ({
                    id: order.id,
                    customer: order.customer || "Customer",
                    date: order.billDate,
                    status: null,
                    amount: Number(order.amount || 0)
                })),
                categories: categoryRows.map((category, index) => ({
                    label: category.label || "Category",
                    value: Number(category.value || 0),
                    tone: ["blue", "purple", "green", "orange", "pink"][index % 5]
                }))
            }
        });
    } catch (error) {
        console.error("Dashboard summary error:", error);
        res.status(500).json({
            success: false,
            message: "Dashboard data fetch nahi ho saka.",
            error: error.message
        });
    }
});

/* =========================================
   GLOBAL DASHBOARD SEARCH
   Products + Customers + Bills
   ========================================= */

router.get("/search", async (req, res) => {
    try {
        const searchText = String(req.query.q || "").trim();

        // Chhoti query par database search nahi karenge.
        if (searchText.length < 2) {
            return res.json({
                success: true,
                data: {
                    products: [],
                    customers: [],
                    bills: []
                }
            });
        }

        // Search ko safe tarike se SQL LIKE ke liye prepare karein.
        const escapeLike = (value) =>
            value.replace(/[\\%_]/g, "\\$&");

        const term = `%${escapeLike(searchText)}%`;

        const [
            productColumns,
            customerColumns,
            billColumns,
            detailColumns
        ] = await Promise.all([
            getColumns("products"),
            getColumns("customers"),
            getColumns("bill"),
            getColumns("billing_details")
        ]);

        const productId = pickColumn(
            productColumns,
            ["productid", "product_id", "id"]
        );

        const productName = pickColumn(
            productColumns,
            ["title", "productname", "product_name", "name"]
        );
        console.log("Product name column:", productName);

        const productPrice = pickColumn(
            productColumns,
            ["offerprice", "price"]
        );

        const customerId = pickColumn(
            customerColumns,
            ["customerid", "customer_id", "id"]
        );

        const customerName = pickColumn(
            customerColumns,
            ["customername", "customer_name", "fullname", "full_name", "name"]
        );

        const mobileColumn = pickColumn(
            customerColumns,
            [
                "mobileno",
                "mobile_no",
                "mobile",
                "mobile_number",
                "phone",
                "contact",
                "contactno",
                "contact_no"
            ]
        );

        const emailColumn = pickColumn(
            customerColumns,
            ["email", "emailid", "email_id", "customeremail"]
        );

        const billNo = pickColumn(
            billColumns,
            ["billno", "bill_no"]
        );

        const billDate = pickColumn(
            billColumns,
            ["billdate", "bill_date"]
        );

        const billCustomerId = pickColumn(
            billColumns,
            ["customerid", "customer_id"]
        );

        const detailBillNo = pickColumn(
            detailColumns,
            ["billno", "bill_no"]
        );

        const detailAmount = pickColumn(
            detailColumns,
            ["amount", "total", "totalamount", "total_amount"]
        );

        const products = [];
        const customers = [];
        const bills = [];

        // 1. PRODUCT SEARCH
        if (productId && productName) {
            const conditions = [
                `CAST(p.\`${productId}\` AS CHAR) LIKE ?`,
                `p.\`${productName}\` LIKE ?`
            ];

            const params = [term, term];

            const [rows] = await db.query(
                `
                SELECT
                    p.\`${productId}\` AS id,
                    p.\`${productName}\` AS name,
                    ${safeColumn("p", productPrice, "0")} AS price
                FROM products p
                WHERE ${conditions.join(" OR ")}
                ORDER BY p.\`${productName}\` ASC
                LIMIT 5
                `,
                params
            );

            products.push(...rows);
            console.log("Search text:", searchText);
            console.log("Product search results:", rows);
        }

        // 2. CUSTOMER SEARCH
        if (customerId) {
            const conditions = [
                `CAST(c.\`${customerId}\` AS CHAR) LIKE ?`
            ];

            const params = [term];

            if (customerName) {
                conditions.push(`c.\`${customerName}\` LIKE ?`);
                params.push(term);
            }

            if (mobileColumn) {
                conditions.push(
                    `CAST(c.\`${mobileColumn}\` AS CHAR) LIKE ?`
                );
                params.push(term);
            }

            if (emailColumn) {
                conditions.push(`c.\`${emailColumn}\` LIKE ?`);
                params.push(term);
            }

            const [rows] = await db.query(
                `
                SELECT
                    c.\`${customerId}\` AS id,
                    ${customerName
                    ? `c.\`${customerName}\``
                    : "CAST(c.`" + customerId + "` AS CHAR)"
                } AS name,
                    ${mobileColumn
                    ? `c.\`${mobileColumn}\``
                    : "NULL"
                } AS mobile,
                    ${emailColumn
                    ? `c.\`${emailColumn}\``
                    : "NULL"
                } AS email
                FROM customers c
                WHERE ${conditions.join(" OR ")}
                ORDER BY c.\`${customerId}\` DESC
                LIMIT 5
                `,
                params
            );

            customers.push(...rows);
        }

        // 3. BILL / ORDER SEARCH
        if (billNo && billDate) {
            const conditions = [
                `CAST(b.\`${billNo}\` AS CHAR) LIKE ?`,
                `CAST(b.\`${billDate}\` AS CHAR) LIKE ?`
            ];

            const params = [term, term];

            const canJoinCustomer =
                customerId &&
                customerId === billCustomerId;

            if (canJoinCustomer) {
                if (customerName) {
                    conditions.push(
                        `c.\`${customerName}\` LIKE ?`
                    );
                    params.push(term);
                }

                if (mobileColumn) {
                    conditions.push(
                        `CAST(c.\`${mobileColumn}\` AS CHAR) LIKE ?`
                    );
                    params.push(term);
                }
            }

            const canJoinDetails =
                detailBillNo && detailAmount;

            // Exact bill number ko priority dene ke liye
            params.push(searchText);

            const [rows] = await db.query(
                `
                SELECT
                    b.\`${billNo}\` AS id,
                    b.\`${billDate}\` AS billDate,
                    ${canJoinCustomer && customerName
                    ? `c.\`${customerName}\``
                    : "NULL"
                } AS customer,
                    ${canJoinCustomer && mobileColumn
                    ? `c.\`${mobileColumn}\``
                    : "NULL"
                } AS mobile,
                    ${canJoinDetails
                    ? `COALESCE(SUM(bd.\`${detailAmount}\`), 0)`
                    : "0"
                } AS amount
                FROM bill b
                ${canJoinCustomer
                    ? `LEFT JOIN customers c
                           ON c.\`${customerId}\` = b.\`${billCustomerId}\``
                    : ""
                }
                ${canJoinDetails
                    ? `LEFT JOIN billing_details bd
                           ON bd.\`${detailBillNo}\` = b.\`${billNo}\``
                    : ""
                }
                WHERE ${conditions.join(" OR ")}
                GROUP BY
                    b.\`${billNo}\`,
                    b.\`${billDate}\`
                    ${canJoinCustomer && customerName
                    ? `, c.\`${customerName}\``
                    : ""
                }
                    ${canJoinCustomer && mobileColumn
                    ? `, c.\`${mobileColumn}\``
                    : ""
                }
                ORDER BY
    CASE
        WHEN CAST(b.\`${billNo}\` AS CHAR) = ? THEN 0
        ELSE 1
    END ASC,
    b.\`${billNo}\` DESC
LIMIT 5
                `,
                params
            );

            bills.push(...rows);
        }

        res.json({
            success: true,
            data: {
                products,
                customers,
                bills
            }
        });

    } catch (error) {
        console.error("Dashboard search error:", error);

        res.status(500).json({
            success: false,
            message: "Search data fetch nahi ho saka."
        });
    }
});


module.exports = router;
