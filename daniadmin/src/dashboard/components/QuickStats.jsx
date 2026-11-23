import React from "react";
import { Link } from "react-router-dom";

export default function QuickStats({ quickStats }) {
    return (
        <div className="dd-quick-stat-grid">
            {quickStats.map((item, index) => (
                <Link to={item.path || "/dashboard"} key={item.title || index} className={`dd-quick-stat ${item.tone || ""}`}>
                    <span className="dd-quick-icon">
                        <img
                            src={`/${item.title === 'Companies' ? 'company' : item.title === 'Categories' ? 'category' : item.title === 'Subcategories' ? 'subcategory' : 'color'}.png`}
                            alt={item.title}
                            style={{ width: "50px", height: "50px", objectFit: "contain" }}
                        />
                    </span>
                    <span className="dd-quick-title">{item.title}</span>
                    <strong>{item.value ?? "—"}</strong>
                    <small>Database count</small>
                    <span className="dd-view-all">View All</span>
                </Link>
            ))}
        </div>
    );
}