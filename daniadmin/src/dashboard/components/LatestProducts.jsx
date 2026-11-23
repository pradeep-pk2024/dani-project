import React from "react";
import { Paper } from "@mui/material";
import { Link } from "react-router-dom";

const formatAmount = (amount) => {
    const value = Number(amount);
    if (!Number.isFinite(value)) return "—";
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(value);
};

export default function LatestProducts({ products, loading }) {
    return (
        <Paper elevation={3} className="dd-panel dd-table-panel">
            <div className="dd-panel-heading">
                <h3>Latest Products</h3>
                <Link to="/dashboard/productinterface">View All</Link>
            </div>
            <div className="dd-table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Image</th>
                            <th>Product Name</th>
                            <th>Category</th>
                            <th>Subcategory</th>
                            <th>Color</th>
                            <th>Price</th>
                            <th>Stock</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product, index) => (
                            <tr key={product.id || product.name || index}>
                                <td>
                                    <span className="dd-product-thumb">
                                        {product.picture ? (
                                            <img src={product.picture} alt={product.name || "Product"} onError={(e) => e.currentTarget.style.display = "none"} />
                                        ) : "—"}
                                    </span>
                                </td>
                                <td>{product.name || "—"}</td>
                                <td>{product.category || "—"}</td>
                                <td>{product.subcategory || "—"}</td>
                                <td>{product.color || "—"}</td>
                                <td>{formatAmount(product.price)}</td>
                                <td>{product.stock ?? "—"}</td>
                            </tr>
                        ))}
                        {!products.length && !loading && (
                            <tr><td colSpan="7">No product records found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Paper>
    );
}