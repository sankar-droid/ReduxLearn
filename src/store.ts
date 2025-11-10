import { configureStore } from "@reduxjs/toolkit";
import customerReducer from "../src/Slices/CustomerSlice";


export const store=configureStore({
    reducer:{
       customers: customerReducer
    }
})

export type RouteState=ReturnType<typeof store.getState>
export type AppDispatch=typeof store.dispatch