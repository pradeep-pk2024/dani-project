import React from "react";
import { Paper } from "@mui/material";
import { Link } from "react-router-dom";

export default function ProductsByCategory({ categories, loading }) {
    return (
        <Paper elevation={3} className="dd-panel dd-category-panel">
            <div className="dd-panel-heading">
                <h3>Products by Category</h3>
                <Link to="/dashboard/categoryinterface">View All</Link>
            </div>
            {categories.map((item, index) => {
                const maxCategoryValue = Math.max(...categories.map((c) => Number(c.value) || 0), 1);
                return (
                    <div className="dd-category-row" key={item.label || index}>
                        <span>{item.label}</span>
                        <div className="dd-category-track">
                            <span className={item.tone || ""} style={{ width: `${((Number(item.value) || 0) / maxCategoryValue) * 100}%` }} />
                        </div>
                        <strong>{item.value ?? 0}</strong>
                    </div>
                );
            })}
            {!categories.length && !loading && <p>No category data available.</p>}
        </Paper>
    );
}