import {  createSlice } from "@reduxjs/toolkit";

const cartSlice =  createSlice({
    name: "cart",             // name should be a string
    initialState: [],          // initial state as an array
    reducers: {
        addItem: (state, action) => {
            state.push(action.payload); // RTK uses Immer.js, so mutation is allowed
        },
    },
});

export const { addItem } = cartSlice.actions;
export default cartSlice.reducer;
