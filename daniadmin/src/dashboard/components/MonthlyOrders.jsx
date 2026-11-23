import React from "react";
import { Paper } from "@mui/material";

function BarChart({ values = [], labels = [] }) {
    const maxValue = Math.max(...values.map(Number), 1);
    if (!values.length) return <p>No monthly order data available.</p>;

    return (
        <div className="dd-bar-chart">
            {values.map((value, index) => (
                <div className="dd-bar-column" key={labels[index] || index} >
                    <b>{Number(value) || 0}</b>
                    <div className="dd-bar-track">
                        <span style={{ height: `${((Number(value) || 0) / maxValue) * 100}%` }} />
                    </div>
                    <small>{labels[index] || `Month ${index + 1}`}</small>
                </div>
            ))}
        </div>
    );
}

export default function MonthlyOrders({ values, labels }) {
    return (
        <Paper elevation={3} className="dd-panel">
            <div className="dd-panel-heading">
                <div>
                    <h3>Monthly Orders</h3>
                    <p>Total orders in last 6 months</p>
                </div>
                <select defaultValue="6" aria-label="Chart period">
                    <option value="6">Last 6 Months</option>
                    <option value="12">Last 12 Months</option>
                </select>
            </div>
            <BarChart values={values} labels={labels} />
        </Paper>
    );
}