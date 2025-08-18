import { configureStore } from "@reduxjs/toolkit";
import ExpenseReducer from "./ExpenseSlice";
import themeReducer from "./ThemeSlice";

const Store=configureStore({
    reducer:{
        expense:ExpenseReducer,
        theme:themeReducer,
    }
});
export default Store;