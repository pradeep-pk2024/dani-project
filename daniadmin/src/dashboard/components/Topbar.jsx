import React from "react";
import { useNavigate } from "react-router-dom";

export default function Topbar({
    adminName,
    isSidebarOpen,
    setIsSidebarOpen,
    searchTerm,
    handleSearch,
    showSearchResults,
    searchLoading,
    searchResults,
    setShowSearchResults,
    setSearchTerm
}) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("ADMIN");
        navigate("/login", { replace: true });
    };

    return (
        <header className="dd-topbar">
            <button type="button" className="dd-menu-button" onClick={() => setIsSidebarOpen(!isSidebarOpen)} aria-label="Toggle sidebar"> ☰ </button>

            <div className="dd-search-wrapper">
                <div className="dd-search">
                    <span>⌕</span>
                    <input
                        type="text"
                        placeholder="Search products, orders, customers..."
                        value={searchTerm}
                        onChange={(e) => handleSearch(e.target.value)}
                        onFocus={() => {
                            if (searchTerm.trim()) setShowSearchResults(true);
                        }}
                    />
                </div>

                {/* Search Dropdown logic */}
                {showSearchResults && (
                    <div className="dd-search-dropdown">
                        {searchLoading ? (
                            <p className="dd-search-message">Searching...</p>
                        ) : (
                            <>
                                {/* Products */}
                                {searchResults.products.length > 0 && (
                                    <div className="dd-search-section">
                                        <h4>Products</h4>
                                        {searchResults.products.map((item) => (
                                            <button type="button" className="dd-search-item dd-search-result-button" key={item.id}
                                                onClick={() => {
                                                    setShowSearchResults(false);
                                                    setSearchTerm("");
                                                    navigate("/dashboard/productinterface");
                                                }}
                                            >
                                                <div>
                                                    <strong>{item.name}</strong>
                                                    <small>Product ID: {item.id}</small>
                                                </div>
                                                <span>₹{Number(item.price || 0).toLocaleString("en-IN")}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* Bills */}
                                {searchResults.bills.length > 0 && (
                                    <div className="dd-search-section">
                                        <h4>Bills / Orders</h4>
                                        {searchResults.bills.map((item) => (
                                            <button type="button" className="dd-search-item dd-search-result-button" key={item.id}
                                                onClick={() => {
                                                    setShowSearchResults(false);
                                                    setSearchTerm("");
                                                    navigate(`/editbill?billno=${encodeURIComponent(item.id)}`);
                                                }}
                                            >
                                                <div>
                                                    <strong>Bill #{item.id}</strong>
                                                    <small>{item.customer} · {item.billDate}</small>
                                                </div>
                                                <span>₹{item.amount}</span>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* Customers */}
                                {searchResults.customers.length > 0 && (
                                    <div className="dd-search-section">
                                        <h4>Customers</h4>
                                        {searchResults.customers.map((item) => (
                                            <div className="dd-search-item" key={item.id} >
                                                <div>
                                                    <strong>{item.name}</strong>
                                                    <small>{item.mobile}</small>
                                                </div>
                                                <span>Customer</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {/* No Results */}
                                {!searchResults.products.length && !searchResults.customers.length && !searchResults.bills.length && (
                                    <p className="dd-search-message">No matching records found.</p>
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* Naya Welcome Part - Sirf Date/Time ke saath */}
            <section className="dd-welcome" style={{ justifyContent: "flex-end" }}>
                <div className="dd-date">
                    <strong>▦ &nbsp; Today</strong>
                    <small>
                        {new Date().toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                        })}
                    </small>
                    <span>
                        ◷ &nbsp;
                        {new Date().toLocaleTimeString("en-IN", {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                    </span>
                </div>
            </section>

            <div className="dd-topbar-right">
                <strong>{adminName}</strong>
                <button className="dd-logout" type="button" onClick={handleLogout}> Logout </button>
            </div>
        </header>
    );
}