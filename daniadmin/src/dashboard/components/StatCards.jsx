import React from "react";
import { Grid, Paper } from "@mui/material";

const formatAmount = (amount) => {
    const value = Number(amount);
    if (!Number.isFinite(value)) return "—";
    return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(value);
};

export default function StatCards({ stats }) {
    return (
        <Grid container spacing={1.5} className="dd-stats-grid">
            {stats.map((item, index) => (
                <Grid size={{ xs: 12, sm: 6, xl: 3 }} key={item.title || index} >
                    <Paper elevation={3} className={`dd-stat-card ${item.tone || ""}`} >
                        <div className="dd-stat-icon">{item.icon || "📊"} </div>
                        <div className="dd-stat-info">
                            <span>{item.title}</span>
                            <strong>
                                {String(item.title || "").toLowerCase().includes("sales")
                                    ? formatAmount(item.value)
                                    : item.value ?? "—"}
                            </strong>
                            {item.changePercent != null ? (
                                <small className="dd-stat-change">
                                    <b>{Number(item.changePercent) >= 0 ? "↑" : "↓"}{" "}{Math.abs(Number(item.changePercent))}%</b>
                                    &nbsp; Since last month
                                </small>
                            ) : (
                                <small>Since last month: —</small>
                            )}
                        </div>
                        <div className="dd-sparkline" aria-hidden="true">
                            <svg viewBox="0 0 100 35" width="70" height="35">
                                <polyline
                                    points={
                                        item.sparkline?.length
                                            ? item.sparkline.map((value, pointIndex) => {
                                                const values = item.sparkline.map(Number);
                                                const max = Math.max(...values, 1);
                                                const min = Math.min(...values, 0);
                                                const range = max - min || 1;
                                                const x = values.length > 1 ? (pointIndex * 96) / (values.length - 1) + 2 : 50;
                                                const y = 30 - ((Number(value) - min) / range) * 25;
                                                return `${x},${y}`;
                                            }).join(" ")
                                            : ""
                                    }
                                    fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                    </Paper>
                </Grid>
            ))}
        </Grid>
    );
}