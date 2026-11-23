import React from "react";
import { Paper } from "@mui/material";
import { Link } from "react-router-dom";

const formatAmount = (amount) => {
    const value = Number(amount);
    if (!Number.isFinite(value)) return "—";
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(value);
};

export default function LatestOrders({ orders, loading }) {
    return (
        <Paper elevation={3} className="dd-panel dd-table-panel">
            <div className="dd-panel-heading">
                <h3>Latest Orders</h3>
                <Link to="/dashboard/billing">View All</Link>
            </div>
            <div className="dd-table-scroll">
                <table>
                    <thead>
                        <tr>
                            <th>Customer Name</th>
                            <th>Order ID</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Total Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order, index) => (
                            <tr key={order.id || index}>
                                <td>
                                    <span className="dd-avatar">{order.customer?.slice(0, 1) || "?"}</span>
                                    {order.customer || "—"}
                                </td>
                                <td>{order.id ?? "—"}</td>
                                <td>{order.date || "—"}</td>
                                <td>
                                    <span className={`dd-status ${(order.status || "").toLowerCase()}`}>
                                        {order.status || "—"}
                                    </span>
                                </td>
                                <td><strong>{formatAmount(order.amount)}</strong></td>
                            </tr>
              
              ))}
                        {!orders.length && !loading && (
                            <tr><td colSpan="5">No order records found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </Paper>
    );
}