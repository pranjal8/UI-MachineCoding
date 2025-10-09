import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  devTools: true,
  reducer: {
    cart: cartReducer, // must use the reducer here //reducer object must reference the reducer, , not the slice itself.
  },
});
