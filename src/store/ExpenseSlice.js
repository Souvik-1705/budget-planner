import { createSlice } from "@reduxjs/toolkit";

const ExpenseSlice=createSlice({
    name:"expense",
    initialState:{expenses:[]},
    reducers:{
        setExpenses(state,action){
        state.expenses=action.payload;
    },
    addExpenses(state,action){
        state.expenses.push(action.payload);
    },
    removeExpenses(state,action){
        state.expenses=state.expenses.filter(exp=>exp.id!==action.payload);
    }
    }
});

export const{setExpenses,addExpenses,removeExpenses}=ExpenseSlice.actions;
export default ExpenseSlice.reducer;