import CompanyInterface from "./companies/CompanyInterface"
import { BrowserRouter as Router,Routes,Route } from "react-router-dom"
import DisplayAllCompany from "./companies/DisplayAllCompany"
import CategoryInterface from "./categorys/CategoryInterface"
import DisplayAllCategory from "./categorys/DisplayAllCategory"
import SubcategoryInterface from "./subcategory/SubcategoryInterface"
import DisplayAllSubcategory from "./subcategory/DisplayAllSubcategory"
import ColorInterface from "./colors/ColorInterface";
import DisplayAllColor from "./colors/DisplayAllColor";
import SizeInterface from "./sizes/SizeInterface";
import ProductInterface from "./products/ProductInterface";
import ProductpictureInterface from "./productpicture/ProductpictureInterface"
import AddProductsBill from "./components/AddProductsBill"
import Billing from "./billing/Billing"
import ProductSearch from "./components/ProductSearch"   

function App() {
  
  return (
    <div style={{width:'100%'}}>
    <Router>
      <Routes>
        <Route element={<CompanyInterface />} path="/companyinterface"/>
        <Route element={<DisplayAllCompany />} path="/displayallcompany"/>

        <Route element={<CategoryInterface />} path="/categoryinterface"/>
        <Route element={<DisplayAllCategory />} path="/displayallcategory"/>

        <Route element={<SubcategoryInterface />} path="/subcategoryinterface"/>
        <Route element={<DisplayAllSubcategory />} path="/displayallsubcategory" /> 

        <Route element={<ColorInterface />} path="/colorinterface" />
        <Route element={<DisplayAllColor />} path="/displayallcolor" /> 

        <Route element={<SizeInterface />} path="/sizeinterface" />

         <Route element={<ProductInterface />} path="/productinterface" />
         <Route element={<ProductpictureInterface/>} path="/productpictureinterface"/>
         
         <Route element={<Billing/>} path="/billing" />
         <Route element={<ProductSearch/>} path="/search" />


      </Routes>
    </Router>
    </div>
  )
}

export default App
