import { configureStore } from "@reduxjs/toolkit";
import AuthReducer from "./AuthSlice";
import ExpenseReducer from "./ExpenseSlice";
import themeReducer from "./ThemeSlice";

const Store=configureStore({
    reducer:{
        auth:AuthReducer,
        expense:ExpenseReducer,
        theme:themeReducer,
    }
});
export default Store;