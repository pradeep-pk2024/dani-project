import { configureStore } from "@reduxjs/toolkit";
import  productSlicer from "./Slicer"

var store=configureStore({
    reducer:{products:productSlicer}
})

export default store