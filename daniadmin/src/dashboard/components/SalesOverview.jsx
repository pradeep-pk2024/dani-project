import React from "react";
import { Paper } from "@mui/material";

function LineChart({ values = [], orderValues = [], labels = [] }) {
    const salesValues = values.map((value) => Number(value) || 0);
    const orders = orderValues.map((value) => Number(value) || 0);
    if (!salesValues.length) return <p>No monthly sales data available.</p>;

    const width = 600;
    const height = 240;
    const left = 65;
    const right = 15;
    const top = 20;
    const bottom = 35;
    const allValues = [...salesValues, ...orders];
    const maxValue = Math.max(...allValues, 1);
    const xPosition = (index, length) => length > 1 ? left + (index * (width - left - right)) / (length - 1) : width / 2;
    const yPosition = (value) => height - bottom - (Number(value) / maxValue) * (height - top - bottom);
    const makePoints = (series) => series.map((value, index) => `${xPosition(index, series.length)},${yPosition(value)}`).join(" ");

    return (
        <div className="dd-line-chart">
            <div className="dd-chart-legend">
                <span><i className="sales-dot" /> Sales</span>
                <span><i className="orders-dot" /> Orders</span>
            </div>
            <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label="Monthly sales and orders chart">
                {[0, 0.25, 0.5, 0.75, 1].map((fraction) => {
                    const y = height - bottom - fraction * (height - top - bottom);
                    return (
                        <g key={fraction}>
                            <line x1={left} y1={y} x2={width - right} y2={y} stroke="#8597ba" strokeDasharray="4 4" />
                            <text x={left - 8} y={y + 4} textAnchor="end" fontSize="13" fontWeight="700" fill="#0e0f0f" style={{ fontWeight: 700 }}>
                                {Math.round(maxValue * fraction).toLocaleString("en-IN")}
                            </text>
                        </g>
                    );
                })}
                <polyline points={makePoints(salesValues)} fill="none" stroke="#1764ff" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                <polyline points={makePoints(orders)} fill="none" stroke="#08ad7b" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
                {salesValues.map((value, index) => (
                    <circle key={`sales-${index}`} cx={xPosition(index, salesValues.length)} cy={yPosition(value)} r="4" fill="white" stroke="#1764ff" strokeWidth="2.5" />
                ))}
                {orders.map((value, index) => (
                    <circle key={`orders-${index}`} cx={xPosition(index, orders.length)} cy={yPosition(value)} r="4" fill="white" stroke="#08ad7b" strokeWidth="2.5" />
                ))}
            </svg>
            <div className="dd-chart-months">
                {labels.map((label, index) => (<span key={`${label}-${index}`}>{label}</span>))}
            </div>
        </div>
    );
}

export default function SalesOverview({ values, orderValues, labels }) {
    return (
        <Paper elevation={3} className="dd-panel">
            <div className="dd-panel-heading">
                <div>
                    <h3>Sales Overview</h3>
                    <p>Revenue &amp; Orders</p>
                </div>
                <div className="dd-legend">
                    <span className="dd-legend-item">
                        <span className="dd-legend-dot sales-dot" style={{ display: "inline-block", width: "10px", height: "10px", minWidth: "10px", borderRadius: "50%", backgroundColor: "#4057ff" }}></span> Sales
                    </span>
                    <span className="dd-legend-item">
                        <span className="dd-legend-dot orders-dot" style={{ display: "inline-block", width: "10px", height: "10px", minWidth: "10px", borderRadius: "50%", backgroundColor: "#10b981" }}></span> Orders
                    </span>
                </div>
            </div>
            <LineChart values={values} orderValues={orderValues} labels={labels} />
        </Paper>
    );
}