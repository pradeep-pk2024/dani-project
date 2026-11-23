import React from "react";
import { Link, useLocation } from "react-router-dom";

const menuItems = [
    { label: "Dashboard", path: "/dashboard", icon: "/dashboard.png" },
    { label: "Company", path: "/dashboard/companyinterface", icon: "/company.png" },
    { label: "Category", path: "/dashboard/categoryinterface", icon: "/category.png" },
    { label: "Subcategory", path: "/dashboard/subcategoryinterface", icon: "/subcategory.png" },
    { label: "Color", path: "/dashboard/colorinterface", icon: "/color.png" },
    { label: "Products", path: "/dashboard/productinterface", icon: "/product.png" },
    { label: "Billing", path: "/dashboard/billing", icon: "/billing.png" },

];

export default function Sidebar({ isSidebarOpen }) {
    const location = useLocation();

    return (
        <aside className={`dd-sidebar ${isSidebarOpen ? "" : "dd-sidebar-hidden"}`}>
            <div className="dd-brand">
                <img src="/dani-logo.jpeg" alt="Dani logo" />
                <div>
                    <strong>Dani veni Vici</strong>
                </div>
            </div>

            <div className="dd-menu-title">MENU</div>

            {menuItems.map((item) => (
                <Link key={item.path} to={item.path} className={`dd-menu-link ${location.pathname === item.path ? "active" : ""}`}>
                    <img src={item.icon} alt=""
                        onError={(event) => {
                            event.currentTarget.style.display = "none";
                        }}
                    />
                    <span>{item.label}</span>
                </Link>
            ))}

            <div className="dd-sidebar-promo">
                <div className="dd-promo-art">🛍️</div>
                <strong>Grow Your Business</strong>
                <p>Manage products, sales and customers easily.</p>
                <button type="button">♕ &nbsp; Upgrade Plan</button>
            </div>
        </aside>
    );
}