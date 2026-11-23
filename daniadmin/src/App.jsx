
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import CompanyInterface from "./companies/CompanyInterface";
import DisplayAllCompany from "./companies/DisplayAllCompany";

import CategoryInterface from "./categorys/CategoryInterface";
import DisplayAllCategory from "./categorys/DisplayAllCategory";

import SubcategoryInterface from "./subcategory/SubcategoryInterface";
import DisplayAllSubcategory from "./subcategory/DisplayAllSubcategory";

import ColorInterface from "./colors/ColorInterface";
import DisplayAllColor from "./colors/DisplayAllColor";

import SizeInterface from "./sizes/SizeInterface";
import ProductInterface from "./products/ProductInterface";
import ProductpictureInterface from "./productpicture/ProductpictureInterface";

import Billing from "./billing/Billing";
import ProductSearch from "./components/ProductSearch";
import PrintBill from "./components/PrintBill";
import EditBill from "./components/EditBill";
import DeleteBill from "./components/DeleteBill";
import Login from "./login/Login";
import Dashboard from "./dashboard/Dashboard";

function App() {
    return (
        <div style={{ width: "100%" }}>
            <Router>
                <Routes>

                    <Route element={<Dashboard />} path="/dashboard">
                        <Route element={<div>Dashboard Overview</div>} index />

                        <Route element={<CompanyInterface />} path="companyinterface" />
                        <Route element={<DisplayAllCompany />} path="displayallcompany" />
                        <Route element={<CategoryInterface />} path="categoryinterface" />
                        <Route element={<DisplayAllCategory />} path="displayallcategory" />
                        <Route element={<SubcategoryInterface />} path="subcategoryinterface" />
                        <Route element={<DisplayAllSubcategory />} path="displayallsubcategory" />
                        <Route element={<ColorInterface />} path="colorinterface" /> 
                        <Route element={<DisplayAllColor />} path="displayallcolor" /> 
                        <Route element={<ProductInterface />} path="productinterface" />
                        <Route element={<Billing />} path="billing" />
                    </Route>

                    <Route
                        element={<SizeInterface />}
                        path="/sizeinterface"
                    />

                    <Route
                        element={<ProductpictureInterface />}
                        path="/productpictureinterface"
                    />

                    <Route
                        element={<Billing />}
                        path="/billing"
                    />

                    <Route
                        element={<ProductSearch />}
                        path="/search"
                    />

                    <Route
                        element={<PrintBill />}
                        path="/printbill"
                    />

                    <Route
                        element={<EditBill />}
                        path="/editbill"
                    />

                    <Route
                        element={<Login />}
                        path="/login"
                    />

                    <Route path="/deletebill" element={<DeleteBill />} />

                    <Route
                        element={<Navigate to="/dashboard" replace />}
                        path="/"
                    />

                </Routes>
            </Router>
        </div>
    );
}

export default App;
