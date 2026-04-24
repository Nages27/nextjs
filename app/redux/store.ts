import { configureStore } from "@reduxjs/toolkit";

import ItemReducer from "../redux/ProductSlice";

export const store=configureStore({
reducer:{
    Item:ItemReducer,
}
})

export type RootState=ReturnType<typeof store.getState>;
export type AppDispatch=typeof store.dispatch;
export default store;