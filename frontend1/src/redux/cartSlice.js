import {createSlice} from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    
    initialState:{
        items: []
    },

    reducers:{
        setCartItems: (state,action) => {
            state.items = action.payload;
        },

        clearCart: (state) => {
            state.items = [];
        },

        updateQuantity: (state,action) => {
            const {id, quantity} =action.payload;

            const item = state.items.find(
                (item) => item.id ===id
            );

            if (item && quantity > 0) {
                item.quantity = quantity;
            }
        },

        removeItem: (state,action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload
            );
        }
    }
});

export const{
    setCartItems,
    clearCart,
    updateQuantity,
    removeItem
} = cartSlice.actions;

export default cartSlice.reducer;