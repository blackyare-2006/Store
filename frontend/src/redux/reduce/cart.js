import { createSlice } from '@reduxjs/toolkit'


const cartSlice = createSlice({
    name: "cart",

    initialState: {
        items: [],
        totalprice: 0,
        totalquantity: 0

    },

    reducers: {
        addItemTocart: (state, action) => {
            const existItem = state.items.find((item)=> item._id == action.payload._id)
            if (existItem) {
                existItem.quantity += 1
            }else{

                state.items.push({...action.payload, quantity: 1})
            }
        },
        removeItemFromCart: (state, action) => {
            state.items = state.items.filter((item) => item._id != action.payload._id)
        },
        increasment:(state,action)=>{
            const existItem = state.items.find((item)=> item._id === action.payload._id)
            if (existItem) {
                existItem.quantity += 1
            }
        },
        decreament:(state,action)=>{
            const existItem = state.items.find((item)=> item._id === action.payload._id)
            if (existItem.quantity > 0) {
                existItem.quantity -= 1
                
            }
            
        },

        Calculatetotalquantity: (state)=>{
            let qty = 0
            state.items.forEach((item)=>{
                qty += item.quantity
            })
            state.totalquantity = qty
        },

        calculatetotalprice: (state)=>{
            let price = 0
            state.items.forEach((item)=>{
                price += item.price * item.quantity
            })

            state.totalprice = price 
        }

    }
})

export const { addItemTocart, removeItemFromCart, increasment, decreament, calculatetotalprice,Calculatetotalquantity } = cartSlice.actions
export default cartSlice.reducer

