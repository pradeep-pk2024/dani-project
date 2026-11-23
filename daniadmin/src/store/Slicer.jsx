import { createSlice } from "@reduxjs/toolkit";

var productSlicer=createSlice({
    name:"product",
    initialState:{},
    reducers:{
        addProduct(state,action){
            console.log("xxxxxxxxxxxxxxxxx",action.payload)
            state[action.payload[0]]=action.payload[1]
        },
            deleteProduct(state,action)
        {
            delete state[action.payload[0]]
        },
         clearCart(state,action)
        {
           return[]
        }
    }

})
export default productSlicer.reducer
export const {addProduct,deleteProduct,clearCart}=productSlicer.actions