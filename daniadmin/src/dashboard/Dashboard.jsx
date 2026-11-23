import React, { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { Outlet, useLocation } from "react-router-dom";
import "./dashboard.css";

// Saare Components Import 
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import StatCards from "./components/StatCards";
import MonthlyOrders from "./components/MonthlyOrders";
import SalesOverview from "./components/SalesOverview";
import PaymentMode from "./components/PaymentMode";
import LatestOrders from "./components/LatestOrders";
import LatestProducts from "./components/LatestProducts";
import ProductsByCategory from "./components/ProductsByCategory";
import QuickStats from "./components/QuickStats";

const emptyData = {
    stats: [],
    monthLabels: [],
    monthlyOrders: [],
    sales: [],
    traffic: [],
    quickStats: [],
    products: [],
    orders: [],
    categories: [],
};

export default function Dashboard() {
    const location = useLocation();

    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState({ products: [], customers: [], bills: [] });
    const [searchLoading, setSearchLoading] = useState(false);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const [paymentMode, setPaymentMode] = useState("");

    const [data, setData] = useState(emptyData);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Admin Data Read
    const adminData = (() => {
        try {
            const savedAdmin = localStorage.getItem("ADMIN");
            if (!savedAdmin) return {};
            const parsedAdmin = JSON.parse(savedAdmin);
            return parsedAdmin?.admin || parsedAdmin?.data?.admin || parsedAdmin?.data || parsedAdmin?.result || parsedAdmin;
        } catch (err) {
            return {};
        }
    })();

    const adminName = adminData?.full_name || adminData?.admin_name || adminData?.adminName || adminData?.name || adminData?.username || adminData?.emailid || adminData?.email || "Admin";

    // Check karein ki user Home page par hai ya nahi
    const isHome = ["/dashboard", "/dashboard/"].includes(location.pathname);

    // Dashboard Data API
    useEffect(() => {
        let isActive = true;
        fetch("http://localhost:5000/dashboard/summary")
            .then(async (response) => {
                const result = await response.json();
                if (!response.ok) throw new Error(result.error || `API Error: ${response.status}`);
                if (!result.success || !result.data) throw new Error(result.error || "Dashboard data nahi mila.");
                return result.data;
            })
            .then((result) => {
                if (isActive) {
                    setData({ ...emptyData, ...result });
                    setError("");
                }
            })
            .catch((err) => {
                if (isActive) setError(err.message);
            })
            .finally(() => {
                if (isActive) setLoading(false);
            });

        return () => { isActive = false; };
    }, []);

    // Search Function
    const handleSearch = async (value) => {
        setSearchTerm(value);

        if (!value.trim()) {
            setSearchResults({ products: [], customers: [], bills: [] });
            setShowSearchResults(false);
            return;
        }

        setShowSearchResults(true);
        setSearchLoading(true);

        try {
            const response = await fetch(`http://localhost:5000/dashboard/search?q=${encodeURIComponent(value)}`);
            const result = await response.json();
            if (result.success) setSearchResults(result.data);
        } catch (error) {
            console.error("Search error:", error);
            setSearchResults({ products: [], customers: [], bills: [] });
        } finally {
            setSearchLoading(false);
        }
    };

    return (
        <div className="dd-layout">
            {/* Sidebar Component */}
            <Sidebar isSidebarOpen={isSidebarOpen} />

            <main className={`dd-main ${isSidebarOpen ? "" : "dd-main-expanded"}`}>
                {/* Topbar Component */}
                <Topbar
                    adminName={adminName}
                    isSidebarOpen={isSidebarOpen}
                    setIsSidebarOpen={setIsSidebarOpen}
                    searchTerm={searchTerm}
                    handleSearch={handleSearch}
                    showSearchResults={showSearchResults}
                    searchLoading={searchLoading}
                    searchResults={searchResults}
                    setShowSearchResults={setShowSearchResults}
                    setSearchTerm={setSearchTerm}
                />

                <div className="dd-content">
                    {/* Agar Dashboard par hain toh saare components show honge */}
                    {isHome ? (
                        <>
                            {loading && <p>Dashboard data load ho raha hai...</p>}
                            {error && <p role="alert" style={{ color: 'red' }}>Error: {error}</p>}

                            {/* Welcome / Date / Time section yahan se hata diya gaya hai */}

                            {/* 1. Stat Cards Component */}
                            <StatCards stats={data.stats} />

                            {/* 2. Charts Row */}
                            <Grid container spacing={1.5} className="dd-analytics-grid">
                                <Grid size={{ xs: 12, lg: 5 }}>
                                    <MonthlyOrders values={data.monthlyOrders} labels={data.monthLabels} />
                                </Grid>
                                <Grid size={{ xs: 12, lg: 4 }}>
                                    <SalesOverview values={data.sales} orderValues={data.monthlyOrders} labels={data.monthLabels} />
                                </Grid>
                                <Grid size={{ xs: 12, lg: 3 }}>
                                    <PaymentMode paymentMode={paymentMode} setPaymentMode={setPaymentMode} />
                                </Grid>
                            </Grid>

                            {/* 3. Tables and Quick Stats Row */}
                            <Grid container spacing={1.5} className="dd-lower-grid">
                                <Grid size={{ xs: 12, xl: 6 }}>
                                    <LatestOrders orders={data.orders} loading={loading} />
                                    <ProductsByCategory categories={data.categories} loading={loading} />
                                </Grid>
                                <Grid size={{ xs: 12, xl: 6 }}>
                                    <LatestProducts products={data.products} loading={loading} />
                                    <QuickStats quickStats={data.quickStats} />
                                </Grid>
                            </Grid>

                            <footer className="dd-footer">
                                <span>© {new Date().getFullYear()} Dani. All rights reserved.</span>
                                <div>
                                    <a href="#privacy">Privacy Policy</a>
                                    <a href="#terms">Terms &amp; Conditions</a>
                                    <a href="mailto:support@example.com">Support</a>
                                </div>
                            </footer>
                        </>
                    ) : (
                        /* Agar user Company, Product ya kisi aur page par click karta hai */
                        <Outlet />
                    )}
                </div>
            </main>
        </div>
    );
}